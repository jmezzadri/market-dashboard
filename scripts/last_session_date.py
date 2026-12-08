#!/usr/bin/env python3
"""Print the last COMPLETED NYSE session (YYYY-MM-DD) as of now in New York.

Why this exists (health sweep 2026-12-08): V5_SCAN_DAILY stamped its rows with
`date -u +%F`. GitHub fires its 21:00/22:00 UTC schedules hours late — every
fire since at least 2026-11-18 landed after midnight UTC, some the next
morning — so Monday's scan was written as "2026-12-08" before Tuesday's
session had opened, and Friday's as a Saturday. A scan's date is the session
whose closes it scored, not the clock of the machine that happened to run it.

Rule: weekday, not an NYSE holiday, and New York time at or past 16:15 ->
today; otherwise step back to the previous session.

Usage:  python3 scripts/last_session_date.py            # print the session
        python3 scripts/last_session_date.py --now 2026-12-08T06:56:00Z
"""
from __future__ import annotations

import argparse
import datetime as dt
from zoneinfo import ZoneInfo

# Same set as scripts/reconcile_pipeline_health.py _NYSE_HOL; refresh annually.
NYSE_HOLIDAYS = {
    "2025-01-01", "2025-01-09", "2025-01-20", "2025-02-17", "2025-04-18", "2025-05-26",
    "2025-06-19", "2025-07-04", "2025-09-01", "2025-11-27", "2025-12-25",
    "2026-01-01", "2026-01-19", "2026-02-16", "2026-04-03", "2026-05-25", "2026-06-19",
    "2026-07-03", "2026-09-07", "2026-11-26", "2026-12-25",
    "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31", "2027-06-18",
    "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24",
}
NY = ZoneInfo("America/New_York")
CLOSE_SETTLED = dt.time(16, 15)


def is_session(d: dt.date) -> bool:
    return d.weekday() < 5 and d.isoformat() not in NYSE_HOLIDAYS


def last_completed_session(now: dt.datetime | None = None) -> dt.date:
    now = (now or dt.datetime.now(dt.timezone.utc)).astimezone(NY)
    d = now.date()
    if not (is_session(d) and now.time() >= CLOSE_SETTLED):
        d -= dt.timedelta(days=1)
        while not is_session(d):
            d -= dt.timedelta(days=1)
    return d


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--now", help="ISO timestamp to evaluate instead of the clock (testing)")
    a = ap.parse_args()
    now = dt.datetime.fromisoformat(a.now.replace("Z", "+00:00")) if a.now else None
    print(last_completed_session(now).isoformat())


if __name__ == "__main__":
    main()
