"""HTTP API, SSE live-update stream, and background Slack sync server for Robotics-Worldwide Radar."""

from __future__ import annotations

import json
import os
import queue
import threading
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from typing import Any

import classifier
import db

CHANNEL_ID = os.environ.get("SLACK_CHANNEL_ID", "")
POLL_INTERVAL_SECONDS = int(os.environ.get("POLL_INTERVAL_SECONDS", "45"))
PORT = int(os.environ.get("PORT", "8765"))
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "docs")


def _load_env_file() -> None:
    env_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
    if not os.path.exists(env_path):
        return
    with open(env_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


_load_env_file()
CHANNEL_ID = os.environ.get("SLACK_CHANNEL_ID", CHANNEL_ID)

_sync_lock = threading.Lock()
_sync_state: dict[str, Any] = {
    "last_sync_at": None,
    "last_new_count": 0,
    "status": "idle",
    "error": None,
}
_sse_clients: list[queue.Queue[str]] = []
_sse_lock = threading.Lock()


def _get_slack_token() -> str:
    env_tok = os.environ.get("SLACK_TOKEN")
    if env_tok:
        return env_tok
    cfg_path = os.path.expanduser("~/.gemini/config/mcp_config.json")
    with open(cfg_path, "r", encoding="utf-8") as f:
        cfg = json.load(f)
    auth = cfg["mcpServers"]["slack"]["headers"]["Authorization"]
    return auth.replace("Bearer", "").strip()


def _broadcast_sse(event: str, payload: dict[str, Any]) -> None:
    msg = f"event: {event}\ndata: {json.dumps(payload, ensure_ascii=False)}\n\n"
    with _sse_lock:
        dead: list[queue.Queue[str]] = []
        for q in _sse_clients:
            try:
                q.put_nowait(msg)
            except queue.Full:
                dead.append(q)
        for q in dead:
            _sse_clients.remove(q)


def sync_slack(max_pages: int = 1, incremental: bool = True) -> dict[str, Any]:
    """Fetch messages from the configured Slack channel, classify, and upsert into SQLite."""
    with _sync_lock:
        _sync_state["status"] = "syncing"
        _sync_state["error"] = None
        try:
            token = _get_slack_token()
            oldest = db.get_latest_ts() if incremental else None
            cursor: str | None = None
            all_records: list[dict[str, Any]] = []

            for _ in range(max_pages):
                params: dict[str, str] = {"channel": CHANNEL_ID, "limit": "200"}
                if oldest:
                    params["oldest"] = oldest
                if cursor:
                    params["cursor"] = cursor
                url = f"https://slack.com/api/conversations.history?{urllib.parse.urlencode(params)}"
                req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
                with urllib.request.urlopen(req, timeout=20) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                if not data.get("ok"):
                    raise RuntimeError(f"Slack API error: {data.get('error')}")
                for m in data.get("messages", []):
                    rec = classifier.parse_slack_message(m)
                    if rec:
                        all_records.append(rec)
                cursor = (data.get("response_metadata") or {}).get("next_cursor")
                if not cursor:
                    break

            new_count = db.upsert_posts(all_records)
            now_iso = datetime.now(timezone.utc).isoformat()
            _sync_state.update(
                {
                    "last_sync_at": now_iso,
                    "last_new_count": new_count,
                    "status": "ok",
                    "error": None,
                    "total_posts": db.get_total_count(),
                }
            )
            if new_count > 0:
                _broadcast_sse(
                    "new_posts",
                    {
                        "new_count": new_count,
                        "total_posts": _sync_state["total_posts"],
                        "last_sync_at": now_iso,
                    },
                )
            return dict(_sync_state)
        except Exception as exc:
            _sync_state["status"] = "error"
            _sync_state["error"] = str(exc)
            return dict(_sync_state)


def _background_poller() -> None:
    # Initial backfill if DB is empty, else quick incremental sync
    if db.get_total_count() < 50:
        sync_slack(max_pages=3, incremental=False)
    else:
        sync_slack(max_pages=1, incremental=True)

    while True:
        time.sleep(POLL_INTERVAL_SECONDS)
        sync_slack(max_pages=1, incremental=True)


class RadarHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=STATIC_DIR, **kwargs)

    def log_message(self, format: str, *args: Any) -> None:
        # Keep logs concise
        pass

    def _send_json(self, data: Any, status: int = 200) -> None:
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        qs = urllib.parse.parse_qs(parsed.query)

        def q1(name: str, default: str = "") -> str:
            return qs.get(name, [default])[0]

        if path == "/api/taxonomy":
            self._send_json(classifier.TAXONOMY)
            return

        if path == "/api/status":
            self._send_json({**_sync_state, "total_posts": db.get_total_count(), "channel_id": CHANNEL_ID, "poll_interval": POLL_INTERVAL_SECONDS})
            return

        if path == "/api/posts":
            res = db.query_posts(
                q=q1("q"),
                l1=q1("l1"),
                l2=q1("l2"),
                topic=q1("topic"),
                country=q1("country"),
                city=q1("city"),
                deadline_mode=q1("deadline"),
                days=int(q1("days", "0") or "0"),
                sort=q1("sort", "newest"),
                limit=min(int(q1("limit", "120") or "120"), 500),
                offset=int(q1("offset", "0") or "0"),
            )
            self._send_json(res)
            return

        if path.startswith("/api/posts/"):
            ts = urllib.parse.unquote(path[len("/api/posts/"):])
            post = db.get_post(ts)
            if not post:
                self._send_json({"error": "Not found"}, status=404)
            else:
                self._send_json(post)
            return

        if path == "/api/stats":
            self._send_json(db.get_stats())
            return

        if path == "/api/globe":
            self._send_json(db.get_globe_data(l1_filter=q1("l1"), upcoming_only=q1("upcoming") == "1"))
            return

        if path == "/api/stream":
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "keep-alive")
            self.end_headers()
            q: queue.Queue[str] = queue.Queue(maxsize=32)
            with _sse_lock:
                _sse_clients.append(q)
            try:
                self.wfile.write(f"event: connected\ndata: {json.dumps({'ok': True})}\n\n".encode("utf-8"))
                self.wfile.flush()
                while True:
                    try:
                        msg = q.get(timeout=20)
                        self.wfile.write(msg.encode("utf-8"))
                        self.wfile.flush()
                    except queue.Empty:
                        self.wfile.write(b": heartbeat\n\n")
                        self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                with _sse_lock:
                    if q in _sse_clients:
                        _sse_clients.remove(q)
            return

        if path == "/" or path == "":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/sync":
            qs = urllib.parse.parse_qs(parsed.query)
            full = qs.get("full", ["false"])[0].lower() == "true"
            res = sync_slack(max_pages=4 if full else 1, incremental=not full)
            self._send_json(res)
            return
        self._send_json({"error": "Not found"}, status=404)


def main() -> None:
    db.init_db()
    poller = threading.Thread(target=_background_poller, daemon=True)
    poller.start()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), RadarHandler)
    print(f"Robotics-Worldwide Radar running at http://127.0.0.1:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
