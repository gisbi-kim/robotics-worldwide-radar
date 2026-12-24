"""SQLite persistence layer for Robotics-Worldwide Radar."""

from __future__ import annotations

import json
import os
import sqlite3
import threading
from datetime import datetime, timedelta, timezone
from typing import Any

DB_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
DB_PATH = os.path.join(DB_DIR, "radar.db")

_lock = threading.Lock()


def _connect() -> sqlite3.Connection:
    os.makedirs(DB_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with _lock, _connect() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS posts (
                ts TEXT PRIMARY KEY,
                ts_float REAL NOT NULL,
                created_at TEXT NOT NULL,
                raw_title TEXT NOT NULL,
                title TEXT NOT NULL,
                sender TEXT,
                body TEXT,
                permalink TEXT,
                l1_category TEXT NOT NULL,
                l2_subcategory TEXT NOT NULL,
                tags_json TEXT NOT NULL,
                topics_json TEXT NOT NULL,
                country TEXT,
                country_code TEXT,
                city TEXT,
                institution TEXT,
                lat REAL,
                lng REAL,
                deadline TEXT,
                urls_json TEXT NOT NULL
            )
            """
        )
        conn.execute("CREATE INDEX IF NOT EXISTS idx_ts_float ON posts(ts_float DESC)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_l1 ON posts(l1_category)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_l2 ON posts(l2_subcategory)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_country ON posts(country)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_deadline ON posts(deadline)")
        conn.commit()


def upsert_posts(records: list[dict[str, Any]]) -> int:
    """Insert or update posts; returns number of newly inserted rows."""
    if not records:
        return 0
    new_count = 0
    with _lock, _connect() as conn:
        existing = {
            row[0]
            for row in conn.execute(
                f"SELECT ts FROM posts WHERE ts IN ({','.join('?' for _ in records)})",
                [r["ts"] for r in records],
            ).fetchall()
        }
        for r in records:
            if r["ts"] not in existing:
                new_count += 1
            conn.execute(
                """
                INSERT INTO posts (
                    ts, ts_float, created_at, raw_title, title, sender, body, permalink,
                    l1_category, l2_subcategory, tags_json, topics_json,
                    country, country_code, city, institution, lat, lng, deadline, urls_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(ts) DO UPDATE SET
                    title=excluded.title,
                    l1_category=excluded.l1_category,
                    l2_subcategory=excluded.l2_subcategory,
                    tags_json=excluded.tags_json,
                    topics_json=excluded.topics_json,
                    country=excluded.country,
                    country_code=excluded.country_code,
                    city=excluded.city,
                    institution=excluded.institution,
                    lat=excluded.lat,
                    lng=excluded.lng,
                    deadline=excluded.deadline,
                    urls_json=excluded.urls_json
                """,
                (
                    r["ts"],
                    r["ts_float"],
                    r["created_at"],
                    r["raw_title"],
                    r["title"],
                    r["sender"],
                    r["body"],
                    r["permalink"],
                    r["l1_category"],
                    r["l2_subcategory"],
                    json.dumps(r["tags"], ensure_ascii=False),
                    json.dumps(r["topics"], ensure_ascii=False),
                    r["country"],
                    r["country_code"],
                    r["city"],
                    r["institution"],
                    r["lat"],
                    r["lng"],
                    r["deadline"],
                    json.dumps(r["urls"], ensure_ascii=False),
                ),
            )
        conn.commit()
    return new_count


def get_latest_ts() -> str | None:
    with _lock, _connect() as conn:
        row = conn.execute("SELECT ts FROM posts ORDER BY ts_float DESC LIMIT 1").fetchone()
        return row["ts"] if row else None


def get_total_count() -> int:
    with _lock, _connect() as conn:
        return conn.execute("SELECT COUNT(*) FROM posts").fetchone()[0]


def _row_to_dict(row: sqlite3.Row, include_body: bool = False) -> dict[str, Any]:
    d = {
        "ts": row["ts"],
        "ts_float": row["ts_float"],
        "created_at": row["created_at"],
        "title": row["title"],
        "sender": row["sender"] or "",
        "permalink": row["permalink"] or "",
        "l1_category": row["l1_category"],
        "l2_subcategory": row["l2_subcategory"],
        "tags": json.loads(row["tags_json"] or "[]"),
        "topics": json.loads(row["topics_json"] or "[]"),
        "country": row["country"] or "",
        "country_code": row["country_code"] or "",
        "city": row["city"] or "",
        "institution": row["institution"] or "",
        "lat": row["lat"],
        "lng": row["lng"],
        "deadline": row["deadline"],
        "urls": json.loads(row["urls_json"] or "[]"),
    }
    if include_body:
        d["body"] = row["body"] or ""
        d["raw_title"] = row["raw_title"] or ""
    else:
        body = row["body"] or ""
        d["snippet"] = " ".join(body.split())[:220]
    return d


def query_posts(
    q: str = "",
    l1: str = "",
    l2: str = "",
    topic: str = "",
    country: str = "",
    city: str = "",
    deadline_mode: str = "",
    days: int = 0,
    sort: str = "newest",
    limit: int = 120,
    offset: int = 0,
) -> dict[str, Any]:
    clauses: list[str] = []
    params: list[Any] = []

    if q:
        like = f"%{q}%"
        clauses.append("(title LIKE ? OR body LIKE ? OR institution LIKE ? OR country LIKE ? OR city LIKE ? OR topics_json LIKE ? OR sender LIKE ?)")
        params.extend([like] * 7)
    if l1:
        clauses.append("l1_category = ?")
        params.append(l1)
    if l2:
        clauses.append("l2_subcategory = ?")
        params.append(l2)
    if topic:
        clauses.append("topics_json LIKE ?")
        params.append(f'%"{topic}"%')
    if country:
        clauses.append("country = ?")
        params.append(country)
    if city:
        clauses.append("city = ?")
        params.append(city)

    today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    if deadline_mode == "upcoming":
        clauses.append("deadline IS NOT NULL AND deadline >= ?")
        params.append(today_str)
    elif deadline_mode == "soon":
        soon_str = (datetime.now(timezone.utc) + timedelta(days=21)).strftime("%Y-%m-%d")
        clauses.append("deadline IS NOT NULL AND deadline >= ? AND deadline <= ?")
        params.extend([today_str, soon_str])

    if days and days > 0:
        cutoff = (datetime.now(timezone.utc) - timedelta(days=days)).timestamp()
        clauses.append("ts_float >= ?")
        params.append(cutoff)

    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    if sort == "deadline":
        order = "ORDER BY CASE WHEN deadline IS NULL OR deadline < ? THEN 1 ELSE 0 END, deadline ASC, ts_float DESC"
        order_params: list[Any] = [today_str]
    else:
        order = "ORDER BY ts_float DESC"
        order_params = []

    with _lock, _connect() as conn:
        total = conn.execute(f"SELECT COUNT(*) FROM posts {where}", params).fetchone()[0]
        rows = conn.execute(
            f"SELECT * FROM posts {where} {order} LIMIT ? OFFSET ?",
            params + order_params + [limit, offset],
        ).fetchall()

    return {
        "total": total,
        "items": [_row_to_dict(r, include_body=False) for r in rows],
    }


def get_post(ts: str) -> dict[str, Any] | None:
    with _lock, _connect() as conn:
        row = conn.execute("SELECT * FROM posts WHERE ts = ?", (ts,)).fetchone()
        return _row_to_dict(row, include_body=True) if row else None


def get_stats() -> dict[str, Any]:
    with _lock, _connect() as conn:
        rows = conn.execute("SELECT * FROM posts ORDER BY ts_float DESC").fetchall()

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
    # Weekly buckets (Monday start)
    weekly: dict[str, dict[str, int]] = {}
    # Heatmap: 7 days (Mon=0..Sun=6) x 24 hours (KST)
    heatmap = [[0] * 24 for _ in range(7)]
    upcoming_deadlines: list[dict[str, Any]] = []
    last_7d = 0
    mapped_count = 0

    for r in rows:
        l1 = r["l1_category"]
        l2 = r["l2_subcategory"]
        l1_counts[l1] = l1_counts.get(l1, 0) + 1
        l2_counts.setdefault(l1, {})
        l2_counts[l1][l2] = l2_counts[l1].get(l2, 0) + 1

        if r["ts_float"] >= week_ago:
            last_7d += 1
        if r["lat"] is not None and r["lng"] is not None:
            mapped_count += 1

        for t in json.loads(r["topics_json"] or "[]"):
            topic_counts[t] = topic_counts.get(t, 0) + 1
            if l1 == "Jobs" and l2 == "Industry / Engineer":
                topic_seg["industry"][t] = topic_seg["industry"].get(t, 0) + 1
            elif l1 == "Jobs":
                topic_seg["academic"][t] = topic_seg["academic"].get(t, 0) + 1
            elif l1 in ("Meetings", "Journals"):
                topic_seg["cfp"][t] = topic_seg["cfp"].get(t, 0) + 1

        if r["country"]:
            country_counts[r["country"]] = country_counts.get(r["country"], 0) + 1
        if r["city"] and r["country"]:
            label = f"{r['city']}, {r['country']}"
            city_counts[label] = city_counts.get(label, 0) + 1

        dt_kst = datetime.fromtimestamp(r["ts_float"], tz=kst)
        monday = (dt_kst - timedelta(days=dt_kst.weekday())).strftime("%Y-%m-%d")
        weekly.setdefault(monday, {})
        weekly[monday][l1] = weekly[monday].get(l1, 0) + 1

        heatmap[dt_kst.weekday()][dt_kst.hour] += 1

        if r["deadline"] and r["deadline"] >= today_str:
            upcoming_deadlines.append(
                {
                    "ts": r["ts"],
                    "title": r["title"],
                    "l1_category": l1,
                    "l2_subcategory": l2,
                    "deadline": r["deadline"],
                    "country": r["country"] or "",
                    "city": r["city"] or "",
                    "institution": r["institution"] or "",
                }
            )

    upcoming_deadlines.sort(key=lambda x: x["deadline"])
    deduped_deadlines: list[dict[str, Any]] = []
    seen_dl: set[tuple[str, str]] = set()
    for d in upcoming_deadlines:
        key = (d["title"].strip().lower(), d["deadline"])
        if key not in seen_dl:
            seen_dl.add(key)
            deduped_deadlines.append(d)
    upcoming_deadlines = deduped_deadlines
    sorted_weeks = sorted(weekly.keys())[-16:]

    return {
        "kpis": {
            "total": len(rows),
            "last_7d": last_7d,
            "upcoming_deadlines": len(upcoming_deadlines),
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
        "upcoming_deadlines": upcoming_deadlines[:30],
    }


def get_globe_data(l1_filter: str = "", upcoming_only: bool = False) -> dict[str, Any]:
    clauses = ["lat IS NOT NULL", "lng IS NOT NULL"]
    params: list[Any] = []
    if l1_filter == "Jobs:academic":
        clauses.append("l1_category = 'Jobs' AND l2_subcategory != 'Industry / Engineer'")
    elif l1_filter == "Jobs:industry":
        clauses.append("l1_category = 'Jobs' AND l2_subcategory = 'Industry / Engineer'")
    elif l1_filter:
        clauses.append("l1_category = ?")
        params.append(l1_filter)
    if upcoming_only:
        today_str = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        clauses.append("deadline IS NOT NULL AND deadline >= ?")
        params.append(today_str)
    with _lock, _connect() as conn:
        rows = conn.execute(
            f"SELECT * FROM posts WHERE {' AND '.join(clauses)} ORDER BY ts_float DESC",
            params,
        ).fetchall()

    clusters: dict[tuple[float, float], dict[str, Any]] = {}
    for r in rows:
        key = (round(r["lat"], 3), round(r["lng"], 3))
        if key not in clusters:
            clusters[key] = {
                "lat": r["lat"],
                "lng": r["lng"],
                "city": r["city"] or "",
                "country": r["country"] or "",
                "country_code": r["country_code"] or "",
                "label": f"{r['city']}, {r['country']}" if r["city"] else r["country"],
                "total": 0,
                "by_l1": {},
                "latest_ts": r["ts_float"],
                "posts": [],
            }
        c = clusters[key]
        c["total"] += 1
        l1 = r["l1_category"]
        c["by_l1"][l1] = c["by_l1"].get(l1, 0) + 1
        if r["ts_float"] > c["latest_ts"]:
            c["latest_ts"] = r["ts_float"]
        c["posts"].append(
            {
                "ts": r["ts"],
                "created_at": r["created_at"],
                "title": r["title"],
                "l1_category": l1,
                "l2_subcategory": r["l2_subcategory"],
                "institution": r["institution"] or "",
                "deadline": r["deadline"],
                "topics": json.loads(r["topics_json"] or "[]"),
            }
        )

    points = sorted(clusters.values(), key=lambda x: -x["total"])
    for p in points:
        # Dominant L1 category for pin color
        p["dominant_l1"] = max(p["by_l1"].items(), key=lambda kv: kv[1])[0]

    return {"total_mapped": len(rows), "clusters": points}
