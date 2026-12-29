"""Privacy-safe static data builder for GitHub Pages + daily GitHub Actions sync.

Fetches new announcements from Slack using SLACK_TOKEN & SLACK_CHANNEL_ID env vars
(never hardcoded), strips all internal workspace/private metadata, merges with
existing docs/data/posts.json so history accumulates over time, and writes:
  - docs/data/posts.json
  - docs/data/stats.json
  - docs/data/globe.json
  - docs/data/taxonomy.json
  - docs/data/status.json
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from typing import Any

import classifier

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DATA_DIR = os.path.join(ROOT_DIR, "docs", "data")
POSTS_JSON_PATH = os.path.join(DOCS_DATA_DIR, "posts.json")
SYNC_LOG_PATH = os.path.join(DOCS_DATA_DIR, "sync_log.json")


def _load_env_file() -> None:
    """Load optional local .env file (gitignored) if present."""
    env_path = os.path.join(ROOT_DIR, ".env")
    if not os.path.exists(env_path):
        return
    with open(env_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def _get_slack_config() -> tuple[str, str]:
    _load_env_file()
    token = os.environ.get("SLACK_TOKEN", "").strip()
    channel_id = os.environ.get("SLACK_CHANNEL_ID", "").strip()

    # Local convenience fallback only (never present in CI)
    if not token:
        mcp_cfg = os.path.expanduser("~/.gemini/config/mcp_config.json")
        if os.path.exists(mcp_cfg):
            with open(mcp_cfg, "r", encoding="utf-8") as f:
                cfg = json.load(f)
            auth = cfg.get("mcpServers", {}).get("slack", {}).get("headers", {}).get("Authorization", "")
            token = auth.replace("Bearer", "").strip()

    if not token or not channel_id:
        raise RuntimeError(
            "SLACK_TOKEN and SLACK_CHANNEL_ID must be set (via environment variables / GitHub Secrets or local .env)."
        )
    return token, channel_id


def is_private_or_setup_message(rec: dict[str, Any]) -> bool:
    """Reject internal Slack email-integration setup or Gmail forwarding confirmation messages."""
    hay = f"{rec.get('title','')} {rec.get('body','')} {rec.get('sender','')}".lower()
    markers = (
        "@aprl",
        ".slack.com",
        "자동 전달",
        "forwarding confirmation",
        "이 주소로 전송되거나 전달된 모든 이메일이",
        "has joined the channel",
    )
    return any(m in hay for m in markers)


def sanitize_public_post(rec: dict[str, Any]) -> dict[str, Any]:
    """Strip any internal Slack workspace links, email addresses, user IDs, or private headers."""
    body = rec.get("body") or ""
    # Remove any internal Slack links, slack email addresses, or mentions
    body = re.sub(r"https?://[a-z0-9-]+\.slack\.com/\S+", "", body, flags=re.I)
    body = re.sub(r"[a-z0-9._+-]+@[a-z0-9-]+\.slack\.com", "[redacted]", body, flags=re.I)
    body = re.sub(r"<@[A-Z0-9]+>", "", body)
    body = re.sub(r"<#[A-Z0-9]+(?:\|[^>]*)?>", "", body)
    # Remove common email forwarding headers that might contain private recipient addresses
    body = re.sub(r"^(?:Delivered-To|Return-Path|X-Original-To|X-Forwarded-To):.*$", "", body, flags=re.I | re.M)
    body = body.strip()

    # Filter out any slack.com URLs from extracted URLs
    public_urls = [u for u in (rec.get("urls") or []) if "slack.com" not in u.lower()]

    return {
        "ts": rec["ts"],
        "ts_float": rec["ts_float"],
        "created_at": rec["created_at"],
        "title": rec["title"],
        "sender": rec.get("sender") or "",
        "body": body,
        "l1_category": rec["l1_category"],
        "l2_subcategory": rec["l2_subcategory"],
        "tags": rec.get("tags") or [],
        "topics": rec.get("topics") or [],
        "country": rec.get("country") or "",
        "country_code": rec.get("country_code") or "",
        "city": rec.get("city") or "",
        "institution": rec.get("institution") or "",
        "lat": rec.get("lat"),
        "lng": rec.get("lng"),
        "deadline": rec.get("deadline"),
        "urls": public_urls,
        # Intentionally NO permalink, NO workspace ID, NO raw_title headers
    }


def fetch_slack_messages(token: str, channel_id: str, oldest: str | None, max_pages: int | None) -> list[dict[str, Any]]:
    cursor: str | None = None
    records: list[dict[str, Any]] = []
    page = 0
    while max_pages is None or page < max_pages:
        page += 1
        params: dict[str, str] = {"channel": channel_id, "limit": "200"}
        if oldest:
            params["oldest"] = oldest
        if cursor:
            params["cursor"] = cursor
        url = f"https://slack.com/api/conversations.history?{urllib.parse.urlencode(params)}"
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
        try:
            with urllib.request.urlopen(req, timeout=25) as resp:
                data = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code == 429:
                retry = int(e.headers.get("Retry-After", "5"))
                time.sleep(retry + 1)
                page -= 1
                continue
            raise
        if not data.get("ok"):
            raise RuntimeError(f"Slack API error: {data.get('error')}")
        msgs = data.get("messages", [])
        for m in msgs:
            # Only forwarded mailing list mail belongs on the public site.
            mail = (m.get("files") or [{}])[0]
            if "robotics-worldwide" not in (mail.get("subject") or "").lower():
                continue
            rec = classifier.parse_slack_message(m)
            if rec and not is_private_or_setup_message(rec):
                records.append(sanitize_public_post(rec))
        cursor = (data.get("response_metadata") or {}).get("next_cursor")
        if not cursor or not msgs:
            break
        if page % 5 == 0:
            time.sleep(0.6)
    return records


def compute_stats(posts: list[dict[str, Any]]) -> dict[str, Any]:
    now = datetime.now(timezone.utc)
    kst = timezone(timedelta(hours=9))
    today_str = now.strftime("%Y-%m-%d")
    week_ago = (now - timedelta(days=7)).timestamp()

    l1_counts: dict[str, int] = {}
    l2_counts: dict[str, dict[str, int]] = {}
    topic_counts: dict[str, int] = {}
    topic_seg: dict[str, dict[str, int]] = {"academic": {}, "industry": {}, "cfp": {}}
    country_counts: dict[str, int] = {}
    city_counts: dict[str, int] = {}
    weekly: dict[str, dict[str, int]] = {}
    heatmap = [[0] * 24 for _ in range(7)]
    upcoming_deadlines: list[dict[str, Any]] = []
    last_7d = 0
    mapped_count = 0

    for p in posts:
        l1 = p["l1_category"]
        l2 = p["l2_subcategory"]
        l1_counts[l1] = l1_counts.get(l1, 0) + 1
        l2_counts.setdefault(l1, {})
        l2_counts[l1][l2] = l2_counts[l1].get(l2, 0) + 1

        if p["ts_float"] >= week_ago:
            last_7d += 1
        if p.get("lat") is not None and p.get("lng") is not None:
            mapped_count += 1

        for t in p.get("topics") or []:
            topic_counts[t] = topic_counts.get(t, 0) + 1
            if l1 == "Jobs" and l2 == "Industry / Engineer":
                topic_seg["industry"][t] = topic_seg["industry"].get(t, 0) + 1
            elif l1 == "Jobs":
                topic_seg["academic"][t] = topic_seg["academic"].get(t, 0) + 1
            elif l1 in ("Meetings", "Journals"):
                topic_seg["cfp"][t] = topic_seg["cfp"].get(t, 0) + 1

        if p.get("country"):
            country_counts[p["country"]] = country_counts.get(p["country"], 0) + 1
        if p.get("city") and p.get("country"):
            label = f"{p['city']}, {p['country']}"
            city_counts[label] = city_counts.get(label, 0) + 1

        dt_kst = datetime.fromtimestamp(p["ts_float"], tz=kst)
        monday = (dt_kst - timedelta(days=dt_kst.weekday())).strftime("%Y-%m-%d")
        weekly.setdefault(monday, {})
        weekly[monday][l1] = weekly[monday].get(l1, 0) + 1
        heatmap[dt_kst.weekday()][dt_kst.hour] += 1

        if p.get("deadline") and p["deadline"] >= today_str:
            upcoming_deadlines.append(
                {
                    "ts": p["ts"],
                    "title": p["title"],
                    "l1_category": l1,
                    "l2_subcategory": l2,
                    "deadline": p["deadline"],
                    "country": p.get("country") or "",
                    "city": p.get("city") or "",
                    "institution": p.get("institution") or "",
                }
            )

    upcoming_deadlines.sort(key=lambda x: x["deadline"])
    deduped: list[dict[str, Any]] = []
    seen: set[tuple[str, str]] = set()
    for d in upcoming_deadlines:
        k = (d["title"].strip().lower(), d["deadline"])
        if k not in seen:
            seen.add(k)
            deduped.append(d)

    sorted_weeks = sorted(weekly.keys())
    return {
        "kpis": {
            "total": len(posts),
            "last_7d": last_7d,
            "upcoming_deadlines": len(deduped),
            "countries": len(country_counts),
            "mapped": mapped_count,
        },
        "l1_counts": l1_counts,
        "l2_counts": l2_counts,
        "topics": sorted(topic_counts.items(), key=lambda x: -x[1]),
        "topics_by_segment": {
            "all": sorted(topic_counts.items(), key=lambda x: -x[1]),
            "academic": sorted(topic_seg["academic"].items(), key=lambda x: -x[1]),
            "industry": sorted(topic_seg["industry"].items(), key=lambda x: -x[1]),
            "cfp": sorted(topic_seg["cfp"].items(), key=lambda x: -x[1]),
        },
        "countries": sorted(country_counts.items(), key=lambda x: -x[1]),
        "cities": sorted(city_counts.items(), key=lambda x: -x[1])[:25],
        "timeline": [{"week": w, "counts": weekly[w]} for w in sorted_weeks],
        "heatmap": heatmap,
        "upcoming_deadlines": deduped[:30],
    }


def compute_globe(posts: list[dict[str, Any]]) -> dict[str, Any]:
    clusters: dict[tuple[float, float], dict[str, Any]] = {}
    mapped = 0
    for p in posts:
        if p.get("lat") is None or p.get("lng") is None:
            continue
        mapped += 1
        key = (round(p["lat"], 3), round(p["lng"], 3))
        if key not in clusters:
            clusters[key] = {
                "lat": p["lat"],
                "lng": p["lng"],
                "city": p.get("city") or "",
                "country": p.get("country") or "",
                "country_code": p.get("country_code") or "",
                "label": f"{p['city']}, {p['country']}" if p.get("city") else p.get("country") or "",
                "total": 0,
                "by_l1": {},
                "latest_ts": p["ts_float"],
                "posts": [],
            }
        c = clusters[key]
        c["total"] += 1
        l1 = p["l1_category"]
        c["by_l1"][l1] = c["by_l1"].get(l1, 0) + 1
        if p["ts_float"] > c["latest_ts"]:
            c["latest_ts"] = p["ts_float"]
        c["posts"].append(
            {
                "ts": p["ts"],
                "created_at": p["created_at"],
                "title": p["title"],
                "l1_category": l1,
                "l2_subcategory": p["l2_subcategory"],
                "institution": p.get("institution") or "",
                "deadline": p.get("deadline"),
                "topics": p.get("topics") or [],
            }
        )

    points = sorted(clusters.values(), key=lambda x: -x["total"])
    for pt in points:
        pt["dominant_l1"] = max(pt["by_l1"].items(), key=lambda kv: kv[1])[0]
    return {"total_mapped": mapped, "clusters": points}


def feed_preview(posts, stats, taxonomy):
    """Ship the default feed with status so one request can populate the page."""
    fields = ("ts", "created_at", "title", "country", "country_code", "city",
              "institution", "topics", "deadline", "l1_category", "l2_subcategory")
    return {
        "stats": stats,
        "taxonomy": taxonomy,
        "country_codes": {p["country"]: p["country_code"] for p in posts
                          if p.get("country") and p.get("country_code")},
        "items": [{key: p.get(key) for key in fields} for p in posts[:100]],
    }


def write_json(path: str, data: Any) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))


def main() -> None:
    os.makedirs(DOCS_DATA_DIR, exist_ok=True)

    existing_by_ts: dict[str, dict[str, Any]] = {}
    if os.path.exists(POSTS_JSON_PATH):
        with open(POSTS_JSON_PATH, "r", encoding="utf-8") as f:
            for item in json.load(f):
                existing_by_ts[item["ts"]] = item

    full_backfill = "--full" in sys.argv
    token, channel_id = _get_slack_config()
    oldest = None if full_backfill else (max(existing_by_ts.keys(), key=float) if existing_by_ts else None)
    max_pages = None if full_backfill else (None if oldest else 4)

    fetched = fetch_slack_messages(token, channel_id, oldest=oldest, max_pages=max_pages)
    new_items: list[dict[str, Any]] = []
    for rec in fetched:
        if rec["ts"] not in existing_by_ts:
            new_items.append(rec)
        existing_by_ts[rec["ts"]] = rec
    new_items.sort(key=lambda x: -x["ts_float"])
    new_count = len(new_items)

    if not new_count and not full_backfill and os.path.exists(SYNC_LOG_PATH):
        with open(SYNC_LOG_PATH, encoding="utf8") as stream:
            log = json.load(stream)
        if log and log[0]["synced_at"][:10] == datetime.now(timezone.utc).date().isoformat():
            print("No new announcements")
            return

    posts = sorted(existing_by_ts.values(), key=lambda x: -x["ts_float"])
    stats = compute_stats(posts)
    globe = compute_globe(posts)
    now_iso = datetime.now(timezone.utc).isoformat()

    # Append to sync_log.json (keep latest 180 runs)
    sync_log: list[dict[str, Any]] = []
    if os.path.exists(SYNC_LOG_PATH):
        with open(SYNC_LOG_PATH, "r", encoding="utf-8") as f:
            sync_log = json.load(f)
    by_l1: dict[str, int] = {}
    for item in new_items:
        by_l1[item["l1_category"]] = by_l1.get(item["l1_category"], 0) + 1
    sync_log.insert(
        0,
        {
            "synced_at": now_iso,
            "new_count": new_count,
            "total_posts": len(posts),
            "by_l1": by_l1,
            "items": [
                {
                    "ts": it["ts"],
                    "title": it["title"],
                    "l1_category": it["l1_category"],
                    "l2_subcategory": it["l2_subcategory"],
                    "country": it.get("country") or "",
                    "country_code": it.get("country_code") or "",
                    "deadline": it.get("deadline"),
                }
                for it in new_items[:50]
            ],
        },
    )
    sync_log = sync_log[:180]

    write_json(POSTS_JSON_PATH, posts)
    write_json(os.path.join(DOCS_DATA_DIR, "stats.json"), stats)
    write_json(os.path.join(DOCS_DATA_DIR, "globe.json"), globe)
    write_json(os.path.join(DOCS_DATA_DIR, "taxonomy.json"), classifier.TAXONOMY)
    write_json(SYNC_LOG_PATH, sync_log)
    write_json(
        os.path.join(DOCS_DATA_DIR, "status.json"),
        {
            "mode": "static",
            "preview": feed_preview(posts, stats, classifier.TAXONOMY),
            "last_sync_at": now_iso,
            "last_new_count": new_count,
            "total_posts": len(posts),
        },
    )
    print(f"Built static data: total={len(posts)}, new={new_count}, mapped={globe['total_mapped']}")


if __name__ == "__main__":
    main()
