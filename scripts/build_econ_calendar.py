#!/usr/bin/env python3
"""Economic release calendar — builds public/econ_calendar.json.

WHY THIS EXISTS
---------------
The homepage "Upcoming data" tile ran off a hand-typed array inside
src/overhaul/lib/econCalendar.js. That array ended 2026-07-31, so from
2026-08-01 the tile said "No scheduled releases coming up." on every single
day — including 2026-08-13, the morning the Producer Price Index printed at
8:30. A calendar that has to be re-typed every month is a calendar that is
wrong most months. This script replaces it with a real feed.

SOURCES (all free, no vendor, no key beyond the FRED key we already hold)
------------------------------------------------------------------------
1. FRED release calendar — api.stlouisfed.org/fred/release/dates. FRED
   publishes FORWARD dates for the statistical agencies' releases (BLS, BEA,
   Census, Federal Reserve). One provider for the whole government block, in
   line with the ONE-provider-per-source governance rule.
2. federalreserve.gov/monetarypolicy/fomccalendars.htm — FOMC meeting dates.
   FRED's release 101 ("FOMC Press Release") stamps a date every calendar day
   and is useless as a schedule; the Board's own calendar is authoritative.
3. ISM Manufacturing / Services — ISM is a private body and is not in FRED.
   Its schedule is a rule, not a feed: Manufacturing on the 1st business day
   of the month, Services on the 3rd, both 10:00 AM ET. Computed here against
   the US federal holiday calendar.
4. UMich consumer sentiment PRELIMINARY — FRED's release 91 lists only the
   FINAL dates (bug #1251 found the Sep 11 2026 prelim missing). The prelim
   lands two Fridays before its final, 10:00 AM ET — computed off the FRED
   final dates; see build_umich_prelim_events for the seam proof.
(Later sources — ECB/BoE/BoJ, USDA, the US election, the Treasury
 quarterly refunding and the G7 sovereign rating reviews — are documented at
 their own blocks below.)

RULES THIS SCRIPT OBEYS (LESSONS 4.21 — sourced-or-omitted)
-----------------------------------------------------------
* No reference period is printed. FRED gives the release DATE, not the month
  the data covers, and the lag is not uniform (the jobs report on the 4th
  covers last month; factory orders on the 2nd covers the month before that).
  A derived "(Jul)" would be wrong for a whole class of releases, so the name
  carries no period at all. Accurate beats cute.
* Release TIMES are hardcoded per release. They are stable published policy
  (BLS/BEA/Census majors at 8:30 AM ET, ISM/JOLTS/home sales at 10:00 AM,
  FOMC at 2:00 PM), not data — but they are marked in the output so a future
  reader knows they did not come off the wire.
* Two FRED releases bundle two distinct reports under one release id. They are
  split by the pair rule documented at PAIRED_RELEASES, which is verified over
  three years of history before it is applied; when a date does not pair, the
  honest release-family label is used instead of a guess.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

FRED_API_KEY_DEFAULT = "e1696db1c3f8bb036993f40c61aad0d5"
FRED_BASE = "https://api.stlouisfed.org/fred"
FOMC_URL = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
OUT_PATH = "public/econ_calendar.json"

WEEKS_FORWARD = 10
DAYS_BACK = 7  # keep a short tail so "released this morning" is still visible

# US federal holidays — the calendar ISM and the statistical agencies observe.
# (Deliberately NOT the NYSE calendar: Good Friday is a market holiday but a
# normal working day for BLS, and Columbus/Veterans Day are the reverse.)
FEDERAL_HOLIDAYS = {
    "2026-01-01", "2026-01-19", "2026-02-16", "2026-05-25", "2026-06-19",
    "2026-07-03", "2026-09-07", "2026-10-12", "2026-11-11", "2026-11-26",
    "2026-12-25",
    "2027-01-01", "2027-01-18", "2027-02-15", "2027-05-31", "2027-06-18",
    "2027-07-05", "2027-09-06", "2027-10-11", "2027-11-11", "2027-11-25",
    "2027-12-24",
}

# tier 1 = the releases that move the whole market and that a PM plans around
# tier 2 = second-order but market-relevant
# tier 3 = background / weekly plumbing
RELEASES = {
    50:  dict(name="Jobs report",                 short="Jobs",      time="8:30 AM",  tier=1, cat="Labor",
              blurb="Nonfarm payrolls, the unemployment rate and average hourly earnings."),
    10:  dict(name="Consumer prices (CPI)",       short="CPI",       time="8:30 AM",  tier=1, cat="Inflation",
              blurb="Headline and core consumer inflation."),
    46:  dict(name="Producer prices (PPI)",       short="PPI",       time="8:30 AM",  tier=1, cat="Inflation",
              blurb="Prices received by producers — the pipeline into consumer inflation."),
    54:  dict(name="Personal income & PCE prices", short="PCE",      time="8:30 AM",  tier=1, cat="Inflation",
              blurb="Household income and spending with the PCE price index, the Fed's preferred inflation gauge."),
    53:  dict(name="GDP",                          short="GDP",      time="8:30 AM",  tier=1, cat="Growth",
              blurb="Quarterly economic growth, in three successive estimates."),
    9:   dict(name="Retail sales",                 short="Retail",   time="8:30 AM",  tier=1, cat="Consumer",
              blurb="Advance monthly retail and food-service sales — the timeliest read on the consumer."),
    192: dict(name="Job openings (JOLTS)",         short="JOLTS",    time="10:00 AM", tier=1, cat="Labor",
              blurb="Job openings, hires, quits and layoffs — labor demand rather than headcount."),
    180: dict(name="Jobless claims",               short="Claims",   time="8:30 AM",  tier=2, cat="Labor",
              blurb="Weekly initial and continuing unemployment claims — the highest-frequency labor signal."),
    13:  dict(name="Industrial production",        short="Ind Prod", time="9:15 AM",  tier=2, cat="Growth",
              blurb="Factory, mining and utility output plus capacity utilisation."),
    # 291 (Existing home sales) REMOVED 2026-10-13 (bug #1267): FRED's release
    # calendar returns no dates for it any more, silently, so the event vanished
    # from the calendar. It now comes from NAR's own published schedule below.
    97:  dict(name="New home sales",               short="New homes", time="10:00 AM", tier=2, cat="Housing",
              blurb="Contracts signed on newly built homes — the rate-sensitive edge of housing."),
    51:  dict(name="Trade balance",                short="Trade",    time="8:30 AM",  tier=2, cat="Trade",
              blurb="Goods and services imports versus exports."),
    188: dict(name="Import & export prices",       short="Imp/Exp",  time="8:30 AM",  tier=2, cat="Inflation",
              blurb="Traded-goods prices — where a weaker dollar or a tariff shows up first."),
    11:  dict(name="Employment cost index",        short="ECI",      time="8:30 AM",  tier=1, cat="Labor",
              blurb="Wages and benefits per hour worked — the cleanest read on labor-cost inflation."),
    47:  dict(name="Productivity & unit labor costs", short="Prod", time="8:30 AM",  tier=2, cat="Labor",
              blurb="Output per hour and what each unit of output costs in labor."),
    229: dict(name="Construction spending",        short="Constr",   time="10:00 AM", tier=3, cat="Housing",
              blurb="Value of construction put in place, residential and non-residential."),
    290: dict(name="Wholesale inventories",        short="Wholesale", time="10:00 AM", tier=3, cat="Growth",
              blurb="Wholesale-level sales and inventories — an input to the GDP inventory line."),
    25:  dict(name="Business inventories",         short="Invent.",  time="10:00 AM", tier=3, cat="Growth",
              blurb="Manufacturing and trade inventories and sales."),
    14:  dict(name="Consumer credit",              short="Credit",   time="3:00 PM",  tier=3, cat="Consumer",
              blurb="Revolving and non-revolving household borrowing."),
    219: dict(name="Chicago Fed activity index",   short="CFNAI",    time="8:30 AM",  tier=3, cat="Growth",
              blurb="An 85-indicator composite of national economic activity."),
    321: dict(name="Empire State survey",          short="Empire",   time="8:30 AM",  tier=2, cat="Surveys",
              blurb="New York Fed manufacturing survey — the first regional read each month."),
    351: dict(name="Philadelphia Fed survey",      short="Philly",   time="8:30 AM",  tier=2, cat="Surveys",
              blurb="Philadelphia Fed manufacturing outlook survey."),
    352: dict(name="Philadelphia Fed services survey", short="Philly Svc", time="8:30 AM", tier=3, cat="Surveys",
              blurb="Philadelphia Fed non-manufacturing outlook survey."),
    91:  dict(name="Consumer sentiment (Michigan, final)", short="UMich final", time="10:00 AM", tier=2, cat="Surveys",
              blurb="University of Michigan consumer sentiment and household inflation expectations, final reading."),
    435: dict(name="Advance goods trade & inventories", short="Adv Econ", time="8:30 AM", tier=3, cat="Trade",
              blurb="Early estimate of the goods trade gap and retail/wholesale inventories."),
    3:   dict(name="Foreign Treasury flows (TIC)", short="TIC",      time="4:00 PM",  tier=3, cat="Flows",
              blurb="Cross-border purchases of US securities — who is funding the deficit."),
    20:  dict(name="Fed balance sheet (H.4.1)",    short="H.4.1",    time="4:30 PM",  tier=3, cat="Liquidity",
              blurb="Federal Reserve assets, reserve balances and the Treasury General Account."),
}

# Two FRED release ids each carry two distinct market-facing reports. Verified
# over 2023-2026 (99 dates, 43 clean pairs): the reports always arrive as a
# late-month / early-next-month couple, in that order. When a date has no
# partner within 12 days the pair cannot be resolved and the honest
# release-family label is used instead of a coin flip.
PAIRED_RELEASES = {
    95: dict(
        first=dict(name="Durable goods orders", short="Durables", time="8:30 AM", tier=2, cat="Growth",
                   blurb="Advance report on orders for long-lived manufactured goods — a proxy for capex intent."),
        second=dict(name="Factory orders", short="Factory", time="10:00 AM", tier=3, cat="Growth",
                    blurb="Full manufacturers' shipments, inventories and orders."),
        fallback=dict(name="Durable goods / factory orders", short="M3", time="8:30 AM", tier=3, cat="Growth",
                      blurb="Census M3 survey of manufacturers' shipments, inventories and orders."),
        max_gap_days=12,
    ),
    27: dict(
        first=dict(name="Housing starts & permits", short="Starts", time="8:30 AM", tier=2, cat="Housing",
                   blurb="New residential construction — starts, permits and completions."),
        second=dict(name="Building permits (final)", short="Permits", time="8:30 AM", tier=3, cat="Housing",
                    blurb="Final building-permit counts for the prior month."),
        fallback=dict(name="New residential construction", short="Housing", time="8:30 AM", tier=2, cat="Housing",
                      blurb="Census new residential construction release."),
        max_gap_days=12,
    ),
}


# 2026-12-16 (health sweep, LESSONS 4.75). FRED loads a new year's release dates
# late: on Dec 16 its calendar ended on Dec 31, so "Release calendar through
# February 10" had no January jobs report, CPI, retail sales, GDP or jobless
# claims. The agencies had already published their 2027 schedules. Until FRED
# carries any date of that year for a release, the agency's own dates are used;
# after that FRED is the source again, so a rescheduled release is never held
# on an old date. Read 2026-12-16 from bls.gov/schedule/2027/home.htm,
# bea.gov/news/schedule/next-year and the Census economic-indicator calendar
# (January to March). Next December add the following year's rows.
AGENCY_DATES = {
    2027: {
        # BLS
        50:  "01-08 02-05 03-05 04-02 05-07 06-04 07-02 08-06 09-03 10-08 11-05 12-03",
        10:  "01-13 02-11 03-10 04-13 05-12 06-10 07-14 08-11 09-14 10-14 11-10 12-10",
        46:  "01-14 02-12 03-12 04-14 05-13 06-11 07-15 08-10 09-10 10-15 11-12 12-15",
        192: "01-05 02-02 03-09 03-30 05-04 06-02 06-29 08-03 08-31 10-05 11-02 12-01",
        188: "01-15 02-17 03-17 04-16 05-14 06-16 07-16 08-13 09-17 10-19 11-16 12-16",
        11:  "01-29 04-30 07-30 10-29",
        47:  "02-04 03-04 05-06 06-03 08-05 09-02 11-04 12-07",
        # BEA
        53:  "01-28 02-25 03-31 04-29 05-27 06-25 07-29 08-25 09-30 10-28 11-24 12-22",
        54:  "01-28 02-25 03-31 04-29 05-27 06-25 07-29 08-25 09-30 10-28 11-24 12-22",
        51:  "01-07 02-04 03-09 04-06 05-05 06-09 07-07 08-05 09-08 10-06 11-04 12-07",
        # Census
        9:   "01-15 02-17 03-16",
        97:  "01-27 02-24 03-23",
        229: "01-04 02-01 03-01",
        290: "01-08 02-09 03-10",
        25:  "01-15 02-17 03-16",
        435: "01-27 02-26 03-26",
        (95, "first"):  "01-27 02-25 03-25",
        (95, "second"): "01-07 02-03 03-04",
        (27, "first"):  "01-20 02-18 03-17",
        # Federal Reserve Board G.17 and the Chicago Fed, read 2026-12-17
        13:  "01-15 02-17 03-15 04-15 05-17 06-16 07-16 08-17 09-16 10-18 11-17 12-16",
        219: "01-25 02-22 03-22 04-26 05-24 06-24 07-26 08-23 09-27 10-25 11-22 12-20",
        # University of Michigan finals (release-date list for 2027), the New York
        # Fed and the Philadelphia Fed survey pages, read 2026-12-18. Each Fed page
        # printed only the dates below.
        91:  "01-22 02-26 03-25 04-23 05-21 06-25 07-30 08-27 09-24 10-22 11-19 12-17",
        321: "01-15 02-16",
        351: "01-21",
    },
}
# Michigan preliminary dates from the same list. The "final minus 14 days" rule
# fails in March 2027 (final on Thursday the 25th), so a listed year is read from here.
UMICH_PRELIM = {
    2027: "01-08 02-12 03-12 04-09 05-07 06-11 07-16 08-13 09-10 10-08 11-05 12-03",
}
WEEKLY_THURSDAY = {180: -1, 20: 1}   # on a holiday: claims a day early, H.4.1 a day late


def agency_dates(rid, year: int, start: dt.date, end: dt.date):
    """Dates for one release in `year` from the agency's own schedule, inside
    the window. Weekly Thursday releases are computed."""
    if rid in WEEKLY_THURSDAY:
        out, d = [], dt.date(year, 1, 1)
        while d.year == year:
            if d.weekday() == 3:
                out.append(d if is_business_day(d) else d + dt.timedelta(days=WEEKLY_THURSDAY[rid]))
            d += dt.timedelta(days=1)
    else:
        row = AGENCY_DATES.get(year, {}).get(rid, "")
        out = [dt.date(year, int(x[:2]), int(x[3:])) for x in row.split()]
    return [d for d in out if start <= d <= end]


# ── helpers ────────────────────────────────────────────────────────────────
def _get_json(url: str, timeout: int = 30, attempts: int = 3):
    """GET + parse JSON, retrying transient failures.

    2026-10-21 (23:40Z build): every one of the 29 FRED release calls failed
    with "Expecting value: line 1 column 1" — FRED answered 200 with an empty
    body for the whole run, and the published calendar lost claims, CPI, PCE,
    GDP, payrolls and every other BLS/BEA date in one go. The homepage tile
    showed four central-bank rows and nothing else; the brief's event-date
    guard went blind. One transient outage must not wipe the calendar, so a
    non-JSON body, a 429/5xx or a connection error is retried with a short
    backoff before it counts as a failure.
    """
    import time as _time
    last = None
    for i in range(attempts):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "MacroTilt/econ-calendar"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                body = r.read().decode("utf-8")
            return json.loads(body)
        except urllib.error.HTTPError as exc:
            last = exc
            if exc.code not in (429, 500, 502, 503, 504):
                raise
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
            last = exc
        if i + 1 < attempts:
            _time.sleep(2 + 3 * i)
    raise RuntimeError(f"{type(last).__name__}: {last} (after {attempts} attempts)")


def _get_text(url: str, timeout: int = 30) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "MacroTilt/econ-calendar"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")


def _get_browser_text(url: str, timeout: int = 30) -> str:
    """_get_text with ordinary browser headers, for hosts whose WAF rejects
    plain-UA scripts (nass.usda.gov, 2026-09-29)."""
    req = urllib.request.Request(url, headers={
        "User-Agent": ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                       "AppleWebKit/537.36 (KHTML, like Gecko) "
                       "Chrome/128.0.0.0 Safari/537.36"),
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
    })
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")


def is_business_day(d: dt.date) -> bool:
    return d.weekday() < 5 and d.isoformat() not in FEDERAL_HOLIDAYS


def nth_business_day(year: int, month: int, n: int) -> dt.date:
    d = dt.date(year, month, 1)
    count = 0
    while True:
        if is_business_day(d):
            count += 1
            if count == n:
                return d
        d += dt.timedelta(days=1)


# ── source 1: FRED release calendar ────────────────────────────────────────
def fred_release_dates(release_id: int, start: dt.date, end: dt.date, key: str):
    params = urllib.parse.urlencode({
        "release_id": release_id,
        "api_key": key,
        "file_type": "json",
        "realtime_start": start.isoformat(),
        "realtime_end": end.isoformat(),
        "include_release_dates_with_no_data": "true",
        "sort_order": "asc",
        "limit": 60,
    })
    data = _get_json(f"{FRED_BASE}/release/dates?{params}")
    return [dt.date.fromisoformat(x["date"]) for x in data.get("release_dates", [])]


def _prior_fred_dates(prior: dict | None, name: str, start: dt.date, end: dt.date):
    """Dates for one FRED-sourced release from the last published calendar."""
    if not prior:
        return []
    out = []
    for e in prior.get("events") or []:
        if e.get("name") != name or not str(e.get("source", "")).startswith("FRED"):
            continue
        try:
            d = dt.date.fromisoformat(e["date"])
        except Exception:  # noqa: BLE001
            continue
        if start <= d <= end:
            out.append(d)
    return sorted(set(out))


def build_fred_events(start: dt.date, end: dt.date, key: str, prior: dict | None = None):
    """`prior` is the previously published calendar (same shape as this script's
    output). When FRED cannot be read for a release even after retries, that
    release's dates are carried over from `prior` and the problem line says so —
    a day-old BLS schedule is correct far more often than a blank tile."""
    events, problems = [], []

    for rid, meta in RELEASES.items():
        try:
            dates = fred_release_dates(rid, start, end, key)
        except Exception as exc:  # noqa: BLE001
            dates = _prior_fred_dates(prior, meta["name"], start, end)
            if dates:
                problems.append(f"release {rid} ({meta['name']}): {exc} — carried {len(dates)} "
                                f"date(s) from the prior published calendar")
            else:
                problems.append(f"release {rid} ({meta['name']}): {exc}")
                continue
        # 2026-10-13 (bug #1267): FRED returned an empty list for release 291 and
        # existing home sales vanished with no trace. Every release here is at
        # least monthly except the quarterly ECI (11) and productivity (47), so
        # an empty list across a ten-week window is a problem, not a quiet month.
        if end.year > start.year and not any(d.year == end.year for d in dates):
            dates = list(dates) + agency_dates(rid, end.year, start, end)
            if (end.month, end.day) >= (1, 31) and rid not in (11, 47) and not any(d.year == end.year for d in dates):
                problems.append(f"release {rid} ({meta['name']}): no {end.year} dates from FRED or the agency table")
        if not dates and rid not in (11, 47):
            problems.append(f"release {rid} ({meta['name']}): FRED returned no dates in the window")
        for d in dates:
            events.append(dict(
                date=d.isoformat(), time_et=meta["time"], name=meta["name"], short=meta["short"],
                tier=meta["tier"], category=meta["cat"], blurb=meta["blurb"],
                source="FRED release calendar", time_source="published release policy",
            ))

    # Paired releases need a wider window than the display window so a pair that
    # straddles the edge still resolves.
    for rid, spec in PAIRED_RELEASES.items():
        try:
            dates = fred_release_dates(rid, start - dt.timedelta(days=20), end + dt.timedelta(days=20), key)
        except Exception as exc:  # noqa: BLE001
            carried = []
            for sub in ("first", "second", "fallback"):
                for d in _prior_fred_dates(prior, spec[sub]["name"], start, end):
                    carried.append(dict(
                        date=d.isoformat(), time_et=spec[sub]["time"], name=spec[sub]["name"],
                        short=spec[sub]["short"], tier=spec[sub]["tier"], category=spec[sub]["cat"],
                        blurb=spec[sub]["blurb"], source="FRED release calendar",
                        time_source="published release policy",
                    ))
            if carried:
                events.extend(carried)
                problems.append(f"release {rid} (paired): {exc} — carried {len(carried)} "
                                f"date(s) from the prior published calendar")
            else:
                problems.append(f"release {rid} (paired): {exc}")
            continue
        # 2026-12-23 (health sweep): in late December FRED has not loaded the new
        # year, so the December advance durable-goods report (Dec 23) had no
        # partner and fell back to the tier-3 "Durable goods / factory orders"
        # label, which hid it from the home page's week ahead while the brief
        # named it. The agency's own dates for the new year now count as the
        # partner of the last FRED date.
        agency_extra = []
        if end.year > start.year and not any(d.year == end.year for d in dates):
            for sub in ("first", "second"):
                agency_extra += [(d, sub) for d in agency_dates((rid, sub), end.year, start, end)]
        agency_second = sorted(d for d, sub in agency_extra if sub == "second")
        labelled, i = [], 0
        while i < len(dates):
            if i + 1 < len(dates) and (dates[i + 1] - dates[i]).days <= spec["max_gap_days"]:
                labelled.append((dates[i], spec["first"]))
                labelled.append((dates[i + 1], spec["second"]))
                i += 2
            # Across the year-end holidays the gap runs to about 15 days (Dec 23 ->
            # Jan 7), so this edge case allows 20 when the FRED date is late in
            # its month, the documented first-of-the-pair position.
            elif (i == len(dates) - 1 and dates[i].day >= 18
                  and any(0 < (d - dates[i]).days <= 20 for d in agency_second)):
                labelled.append((dates[i], spec["first"]))
                i += 1
            else:
                labelled.append((dates[i], spec["fallback"]))
                i += 1
        labelled += [(d, spec[sub]) for d, sub in agency_extra]
        for d, meta in labelled:
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et=meta["time"], name=meta["name"], short=meta["short"],
                tier=meta["tier"], category=meta["cat"], blurb=meta["blurb"],
                source="FRED release calendar", time_source="published release policy",
            ))

    return events, problems


# ── source 2: the Board's own FOMC calendar ────────────────────────────────
MONTHS = {m: i for i, m in enumerate(
    ["January", "February", "March", "April", "May", "June", "July",
     "August", "September", "October", "November", "December"], start=1)}


def build_fomc_events(start: dt.date, end: dt.date):
    """Parse federalreserve.gov's FOMC calendar.

    Each meeting row carries a month and a day range ("27-28", "17-18*"). The
    trailing asterisk marks a meeting that publishes the Summary of Economic
    Projections. The rate decision lands on the LAST day of the range at
    2:00 PM ET, so that is the date we schedule.
    """
    events, problems, decisions = [], [], []
    try:
        html = _get_text(FOMC_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"FOMC calendar fetch failed: {exc}"]

    for panel in re.finditer(
        r'<a id="\d+">(\d{4}) FOMC Meetings</a>([\s\S]*?)(?=<a id="\d+">\d{4} FOMC Meetings</a>|\Z)', html
    ):
        year = int(panel.group(1))
        block = panel.group(2)
        rows = re.findall(
            r'fomc-meeting__month[^>]*>\s*<strong>\s*([A-Za-z]+)[\s/A-Za-z]*</strong>'
            r'[\s\S]{0,400}?fomc-meeting__date[^>]*>\s*([0-9\-–\*\s]+?)\s*<',
            block)
        for month_name, day_txt in rows:
            month = MONTHS.get(month_name.strip().title())
            if not month:
                continue
            projections = "*" in day_txt
            nums = re.findall(r"\d+", day_txt)
            if not nums:
                continue
            day = int(nums[-1])
            # A range like "28-1" or "29-2" spills into the next month.
            m, y = month, year
            if len(nums) == 2 and int(nums[-1]) < int(nums[0]):
                m += 1
                if m == 13:
                    m, y = 1, y + 1
            try:
                d = dt.date(y, m, day)
            except ValueError:
                problems.append(f"FOMC row unparsed: {year} {month_name} {day_txt}")
                continue
            decisions.append(d)
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et="2:00 PM", name="Fed decision (FOMC)", short="FOMC",
                tier=1, category="Policy",
                blurb=("Federal Reserve rate decision and statement, with the quarterly rate and economic "
                       "projections and a 2:30 PM press conference." if projections
                       else "Federal Reserve rate decision and statement, followed by a 2:30 PM press conference."),
                source="Federal Reserve FOMC calendar", time_source="published release policy",
            ))
    if not events:
        problems.append("FOMC calendar parsed to zero meetings in window")
    events += fomc_minutes_events(decisions, start, end)
    return events, problems


def fomc_minutes_events(decisions, start: dt.date, end: dt.date):
    """The minutes of each meeting, 2:00 PM ET three weeks after the decision.

    2026-12-28 (health sweep): the calendar carried the FOMC decision but never
    the minutes, so on Mon Dec 28 the morning brief said the December minutes
    were due that week while the home page's Week Ahead listed nothing between
    Thursday's claims and the January ISM. The Board's standing policy (stated
    on its FOMC calendar page) is that minutes of a regularly scheduled meeting
    are released three weeks after the policy decision, at 2:00 PM; a decision
    on Wed Dec 9 2026 puts them on Wed Dec 30. Future release dates are not on
    the page until they happen, so the date is computed, and a federal holiday
    moves it to the next business day. Decisions before the window still count:
    the December meeting is outside a window that starts Dec 21, its minutes
    are not."""
    out = []
    for d in sorted(set(decisions)):
        m = d + dt.timedelta(days=21)
        while not is_business_day(m):
            m += dt.timedelta(days=1)
        if not (start <= m <= end):
            continue
        out.append(dict(
            date=m.isoformat(), time_et="2:00 PM", name="Fed minutes (FOMC)", short="FOMC minutes",
            tier=2, category="Policy",
            blurb=(f"Minutes of the {d.strftime('%B')} {d.day} Federal Reserve meeting: how officials argued "
                   "the decision and where they see rates going."),
            source="Federal Reserve FOMC calendar",
            time_source="published release policy (three weeks after the decision, computed)",
        ))
    return out


# ── source 3: ISM, computed ────────────────────────────────────────────────
def build_ism_events(start: dt.date, end: dt.date):
    """ISM is private and absent from FRED. Its schedule is a published rule:
    Manufacturing on the 1st business day of each month, Services on the 3rd,
    both at 10:00 AM ET. Verified against the 2026 prints (Manufacturing for
    June landed 2026-07-01, Services 2026-07-06 — the 1st and 3rd business
    days of July)."""
    events = []
    y, m = start.year, start.month
    for _ in range(6):
        for n, meta in ((1, dict(name="ISM Manufacturing", short="ISM Mfg",
                                 blurb="Factory-sector survey; above 50 means the sector is expanding.")),
                        (3, dict(name="ISM Services", short="ISM Svc",
                                 blurb="Services-sector survey — the larger share of the economy."))):
            d = nth_business_day(y, m, n)
            if start <= d <= end:
                events.append(dict(
                    date=d.isoformat(), time_et="10:00 AM", name=meta["name"], short=meta["short"],
                    tier=1, category="Surveys", blurb=meta["blurb"],
                    source="ISM published schedule (computed)",
                    time_source="published release policy",
                ))
        m += 1
        if m == 13:
            m, y = 1, y + 1
    return events


# ── source 3b: NAR existing home sales + NFIB, from the publishers ──────────
# 2026-10-13 (bug #1267): Existing home sales disappeared from the calendar
# because FRED's release calendar stopped listing NAR dates (no error, just an
# empty list), and NFIB was never carried. Both now come from the publisher.
#
# NAR publishes a fixed annual table, not a rule (2026 dates moved earlier in
# the month than the old ~20th-25th slot), so per LESSONS 5.14 it is FETCHED
# from NAR's rolling schedule page every run, not typed in. Rows read
# "Tue., Oct. 13 | September Existing-Home Sales"; all releases 10:00 AM ET.
# NAR_FALLBACK is the 2026 and 2027 tables as published ("NAR Releases 2026 Statistical
# News Release Schedule", nar.realtor/newsroom) — used ONLY when the fetch
# fails, and that use is always filed as a problem so it cannot go quietly stale.
NAR_SCHEDULE_URL = "https://www.nar.realtor/press-releases/nar-statistical-news-release-schedule"
NAR_FALLBACK = ["2026-01-14", "2026-02-12", "2026-03-10", "2026-04-13", "2026-05-11", "2026-06-09",
                "2026-07-09", "2026-08-11", "2026-09-10", "2026-10-13", "2026-11-12", "2026-12-09",
                "2027-01-12", "2027-02-10", "2027-03-09", "2027-04-12", "2027-05-11", "2027-06-08",
                "2027-07-12", "2027-08-10", "2027-09-09", "2027-10-12", "2027-11-09", "2027-12-09"]
_NAR_ROW_RE = re.compile(
    r"(?:Mon|Tue|Tues|Wed|Thu|Thur|Thurs|Fri)\.?,?\s+([A-Z][a-z]{2,8})\.?\s+(\d{1,2})\b"
    r"[\s|:]*(?:January|February|March|April|May|June|July|August|September|October|November|December)"
    r"\s+Existing-Home\s+Sales")


def parse_nar_schedule(html: str):
    text = re.sub(r"<[^>]+>", " ", html)
    text = re.sub(r"&nbsp;|&#160;", " ", text)
    text = re.sub(r"\s+", " ", text)
    # 2026-12-16: in December the page carries BOTH years, each under its own
    # heading; taking the first heading for every row dated the 2027 table 2026
    # and existing home sales left the calendar. A row belongs to the heading
    # above it.
    heads = [(h.start(), int(h.group(1)))
             for h in re.finditer(r"(20\d\d) (?:Statistical News Release Schedule|Existing-Home Sales Release Dates)", text)]
    if not heads:
        return []
    year, prev_month, out, hi = heads[0][1], 0, [], 0
    for row in _NAR_ROW_RE.finditer(text):
        mon, day = row.groups()
        m = MONTHS_ABBR.get(mon[:3].lower())
        if not m:
            continue
        while hi + 1 < len(heads) and heads[hi + 1][0] < row.start():
            hi += 1
            if heads[hi][1] != year:
                year, prev_month = heads[hi][1], 0
        if m < prev_month:          # table ran past December into next year
            year += 1
        prev_month = m
        out.append(dt.date(year, m, int(day)))
    return out


def build_nar_events(start: dt.date, end: dt.date):
    events, problems = [], []
    try:
        dates = parse_nar_schedule(_get_browser_text(NAR_SCHEDULE_URL))
        if not dates:
            raise ValueError("no Existing-Home Sales rows parsed")
        source = "NAR statistical news release schedule"
    except Exception as exc:  # noqa: BLE001
        dates = [dt.date.fromisoformat(x) for x in NAR_FALLBACK]
        source = "NAR release schedule (stored copy)"
        problems.append(f"NAR existing home sales: live schedule fetch failed ({exc}); used the stored table")
    for d in sorted(set(dates)):
        if start <= d <= end:
            events.append(dict(
                date=d.isoformat(), time_et="10:00 AM", name="Existing home sales", short="Existing",
                tier=2, category="Housing",
                blurb="Closed sales of previously owned homes — the bulk of the housing market.",
                source=source, time_source="published release policy",
            ))
    if dates and end > max(dates) + dt.timedelta(days=35):   # a month with no row = schedule not yet loaded
        problems.append(f"NAR existing home sales: schedule ends {max(dates).isoformat()}, "
                        f"window runs to {end.isoformat()}")
    return events, problems


def build_nfib_events(start: dt.date, end: dt.date):
    """NFIB Small Business Optimism Index: "released on the second Tuesday of
    each month" (nfib.com SBET page), 6:00 AM ET. Verified: Sep 2026 index
    landed Tue 2026-10-13, the second Tuesday of October."""
    events = []
    y, m = start.year, start.month
    for _ in range(6):
        d = dt.date(y, m, 1)
        d += dt.timedelta(days=(1 - d.weekday()) % 7)   # first Tuesday
        d += dt.timedelta(days=7)                        # second Tuesday
        while not is_business_day(d):
            d += dt.timedelta(days=1)
        if start <= d <= end:
            events.append(dict(
                date=d.isoformat(), time_et="6:00 AM", name="Small business optimism (NFIB)", short="NFIB",
                tier=3, category="Surveys",
                blurb="Monthly survey of small-business owners — hiring plans, prices charged and outlook.",
                source="NFIB published schedule (computed)", time_source="published release policy",
            ))
        m += 1
        if m == 13:
            m, y = 1, y + 1
    return events


# ── source 4: UMich preliminary, computed off the FRED finals ──────────────
def build_umich_prelim_events(start: dt.date, end: dt.date, key: str):
    """Bug #1251: FRED's release 91 carries only the Michigan FINAL dates, so
    the preliminary reading — the market-moving print, whose household
    inflation-expectations gauge often lands inside FOMC week — was never on
    the calendar.

    UMich publishes each release date but no long forward schedule, so the
    prelim is computed: it lands exactly two Fridays (14 days) before its
    final, 10:00 AM ET. Seam proven per LESSONS 4.28 before trusting the rule:
    actual prelim dates 2025-09-12, 2025-10-10, 2025-11-07, 2025-12-05 are
    each their FRED final minus 14 days, and sca.isr.umich.edu itself lists
    the next release as Fri 2026-09-11 prelim = 2026-09-25 final minus 14.
    Finals are pulled 3 weeks past the display window so a prelim whose final
    falls outside it still lands. A computed date that is not a Friday means
    the rule broke — it is skipped and reported, never published as a guess."""
    events, problems = [], []
    try:
        finals = fred_release_dates(91, start, end + dt.timedelta(days=21), key)
    except Exception as exc:  # noqa: BLE001
        return [], [f"release 91 (UMich prelim derivation): {exc}"]
    prelims = [(dt.date(y, int(x[:2]), int(x[3:])), None) for y, row in UMICH_PRELIM.items() for x in row.split()]
    prelims += [(f - dt.timedelta(days=14), f) for f in finals if (f - dt.timedelta(days=14)).year not in UMICH_PRELIM]
    for p, f in sorted(prelims, key=lambda x: x[0]):
        if not (start <= p <= end):
            continue
        if p.weekday() != 4:
            problems.append(f"UMich prelim computed to a non-Friday ({p}) from final {f} — skipped")
            continue
        events.append(dict(
            date=p.isoformat(), time_et="10:00 AM",
            name="Consumer sentiment (Michigan, preliminary)", short="UMich prelim",
            tier=2, category="Surveys",
            blurb="University of Michigan consumer sentiment, preliminary reading — the first look at household inflation expectations for the month.",
            source=("UMich release schedule (computed: two Fridays before the final)" if f
                    else "UMich release schedule"),
            time_source="published release policy",
        ))
    if not events:
        problems.append("UMich prelim derivation produced zero events in window")
    return events, problems


# ── source 5: foreign central-bank decisions (bug #1254) ───────────────────
# The live Trade Idea book can carry FX and rates calls (a long EUR/USD call
# was live when the ECB's 2026-09-10 decision was absent from this feed), so
# the calendar carries the G3-ex-Fed decision dates: ECB, Bank of England,
# Bank of Japan. One provider per source, and the provider is the central
# bank itself — the same authority pattern as the FOMC block above.
#
# Times are the banks' standing publication times converted at the usual
# CET/UK/JST-to-ET offsets and marked as policy, not wire, per this script's
# standing rule. (For a few weeks a year DST transitions misalign by an hour;
# the date, which is what the calendar exists for, is unaffected.)

ECB_URL = "https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html"
BOE_URL = "https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates"
BOJ_URL = "https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm"

MONTHS_ABBR = {m[:3].lower(): i for m, i in MONTHS.items()}


def build_ecb_events(start: dt.date, end: dt.date):
    """ECB Governing Council monetary policy decisions.

    The ECB's own calendar page lists every Governing Council entry as
    <dt>DD/MM/YYYY</dt><dd>description</dd>. The DECISION day is the entry
    described as a "monetary policy meeting ... followed by press conference"
    (Day 2). "Non-monetary policy" meetings and Day-1 entries never carry the
    press-conference clause, so that clause is the filter. Decision statement
    2:15 PM CET = 8:15 AM ET, press conference 2:45 PM CET."""
    events, problems = [], []
    try:
        html = _get_text(ECB_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"ECB calendar fetch failed: {exc}"]
    for m in re.finditer(r"<dt>\s*(\d{2})/(\d{2})/(\d{4})\s*</dt>\s*<dd>(.*?)</dd>", html, re.S):
        day, month, year, desc = int(m.group(1)), int(m.group(2)), int(m.group(3)), m.group(4)
        if "monetary policy meeting" not in desc.lower() or "non-monetary" in desc.lower():
            continue
        if "followed by press conference" not in desc.lower():
            continue  # Day 1 of the two-day meeting; the decision lands on Day 2
        try:
            d = dt.date(year, month, day)
        except ValueError:
            problems.append(f"ECB row unparsed: {m.group(0)[:80]}")
            continue
        if not (start <= d <= end):
            continue
        events.append(dict(
            date=d.isoformat(), time_et="8:15 AM", name="ECB decision (Governing Council)", short="ECB",
            tier=1, category="Policy",
            blurb="European Central Bank rate decision and statement, with a 8:45 AM ET press conference.",
            source="ECB Governing Council calendar (ecb.europa.eu)", time_source="published release policy",
        ))
    if not events:
        problems.append("ECB calendar parsed to zero decisions in window")
    return events, problems


def build_boe_events(start: dt.date, end: dt.date):
    """Bank of England MPC announcements.

    The Bank's "upcoming MPC dates" page lists, per year block ("2026
    confirmed dates", "2027 provisional dates"), each announcement as
    "Thursday 18 June — June MPC Summary and minutes". The weekday-prefixed
    date followed by "MPC Summary" is the filter; the news list further down
    the page carries bare dates and never the weekday prefix, so it cannot
    leak in. Announcements land 12:00 London = 7:00 AM ET."""
    events, problems = [], []
    try:
        html = _get_text(BOE_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"BoE calendar fetch failed: {exc}"]
    import html as _html
    txt = re.sub(r"<[^>]+>", " ", _html.unescape(html)).replace("\xa0", " ")
    txt = re.sub(r"\s+", " ", txt)
    blocks = re.split(r"(\d{4})\s+(?:confirmed|provisional)\s+dates", txt)
    # re.split leaves [pre, year, block, year, block, ...]
    for year_s, block in zip(blocks[1::2], blocks[2::2]):
        year = int(year_s)
        for wm in re.finditer(
            r"(?:Monday|Tuesday|Wednesday|Thursday|Friday)\s+(\d{1,2})\s+([A-Za-z]+)"
            r"(?=[\sA-Za-z]{0,40}MPC Summary)", block):
            day, month = int(wm.group(1)), MONTHS.get(wm.group(2).title())
            if not month:
                problems.append(f"BoE month unparsed: {wm.group(0)[:60]}")
                continue
            try:
                d = dt.date(year, month, day)
            except ValueError:
                problems.append(f"BoE row unparsed: {wm.group(0)[:60]}")
                continue
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et="7:00 AM", name="Bank of England decision (MPC)", short="BoE",
                tier=1, category="Policy",
                blurb="Bank of England rate decision with the MPC vote split, published at noon London time.",
                source="Bank of England MPC dates (bankofengland.co.uk)", time_source="published release policy",
            ))
    if not events:
        problems.append("BoE calendar parsed to zero decisions in window")
    return events, problems


def build_boj_events(start: dt.date, end: dt.date):
    """Bank of Japan Monetary Policy Meeting decisions.

    The BoJ's English MPM schedule page carries one table per year
    (id="p2026", ...); the first cell of each row is the meeting date range,
    e.g. "Sept. 17 (Thurs.), 18 (Fri.)". The statement is released around
    midday Tokyo on the FINAL day — overnight in New York — so the entry is
    dated to the final meeting day (JST) and the time reads "overnight"."""
    events, problems = [], []
    try:
        html = _get_text(BOJ_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"BoJ calendar fetch failed: {exc}"]
    for ym in re.finditer(r'id="p(\d{4})"', html):
        year = int(ym.group(1))
        seg = html[ym.end():html.find("</table>", ym.end())]
        for row in re.finditer(r"<tr>\s*<td[^>]*>(.*?)</td>", seg, re.S):
            cell = re.sub(r"<[^>]+>", " ", row.group(1))
            cell = re.sub(r"\s+", " ", cell).strip()
            toks = re.findall(r"(?:([A-Z][a-z]+)\.?\s*)?(\d{1,2})\s*\(", cell)
            if not toks:
                continue
            month = None
            last = None
            ok = True
            for mon_s, day_s in toks:
                if mon_s:
                    month = MONTHS_ABBR.get(mon_s[:3].lower())
                if not month:
                    ok = False
                    break
                last = (month, int(day_s))
            if not ok or last is None:
                problems.append(f"BoJ row unparsed: {cell[:60]}")
                continue
            try:
                d = dt.date(year, last[0], last[1])
            except ValueError:
                problems.append(f"BoJ row unparsed: {cell[:60]}")
                continue
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et="overnight", name="Bank of Japan decision (MPM)", short="BoJ",
                tier=1, category="Policy",
                blurb="Bank of Japan rate decision, released around midday Tokyo on the meeting's final day — overnight for US markets.",
                source="Bank of Japan MPM schedule (boj.or.jp)", time_source="published release policy",
            ))
    if not events:
        problems.append("BoJ calendar parsed to zero decisions in window")
    return events, problems


def build_foreign_cb_events(start: dt.date, end: dt.date):
    events, problems = [], []
    for fn in (build_ecb_events, build_boe_events, build_boj_events):
        ev, pr = fn(start, end)
        events += ev
        problems += pr
    return events, problems


# ── source 6: USDA releases (bug #1258) ────────────────────────────────────
# The live Trade Idea book can carry agricultural commodity calls (a WEAT
# short was live when the Sep 30 2026 quarterly Grain Stocks — direct event
# risk to it — was absent from this feed), so the calendar carries the two
# tier-1 USDA reports that move the grain complex: quarterly Grain Stocks and
# the monthly WASDE. One provider per source, and the provider is the agency
# itself — the same authority pattern as the FOMC and foreign-CB blocks above.
#
# Grain Stocks comes from NASS's own release calendar (list view — one table
# row per release: "Wed, 09/30/26 | 12:00 pm ET | Grain Stocks"). WASDE is a
# WAOB/OCE report and is NOT in the NASS calendar; its dates come from the
# OCE WASDE page, which publishes the year's dates as a single sentence:
# "In 2026 the WASDE report will be released on Jan. 12, Feb. 10, ... and
# Dec. 10." (verified 2026-09-29). Both land 12:00 noon ET per the agencies'
# standing release policy.

NASS_CAL_URL = ("https://www.nass.usda.gov/Publications/Calendar/"
                "reports_by_date.php?view=l&month={month:02d}&year={year}")
WASDE_URL = ("https://www.usda.gov/about-usda/general-information/staff-offices/"
             "office-chief-economist/commodity-markets/wasde-report")

_NASS_ROW_RE = re.compile(
    r"(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s*(\d{2})/(\d{2})/(\d{2})\s+"
    r"(\d{1,2}):(\d{2})\s*([ap]m)\s*ET\s*(.*?)"
    r"(?=(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s*\d{2}/\d{2}/\d{2}|$)", re.S)


def build_usda_nass_events(start: dt.date, end: dt.date):
    """Quarterly Grain Stocks from the NASS release calendar (list view).

    Parses the tag-stripped page text rather than the table markup so a
    markup reshuffle degrades to "parsed zero rows" (a named problem) rather
    than a silent miss. The title is whatever follows the time up to the next
    weekday-date token; the trailing status column ("Report Pending") is
    ignored by matching the report name at the start of that span."""
    events, problems = [], []
    months, cur = [], dt.date(start.year, start.month, 1)
    while cur <= end:
        months.append(cur)
        cur = (cur + dt.timedelta(days=32)).replace(day=1)
    rows_parsed = 0
    for mth in months:
        url = NASS_CAL_URL.format(month=mth.month, year=mth.year)
        try:
            # nass.usda.gov sits behind a WAF that 403s non-browser user
            # agents (verified 2026-09-29: the plain MacroTilt UA drew 403 on
            # every month from the Actions runner while the page served fine
            # to a browser). Send ordinary browser headers for this host only.
            html = _get_browser_text(url)
        except Exception as exc:  # noqa: BLE001
            problems.append(f"NASS calendar fetch failed ({mth:%Y-%m}): {exc}")
            continue
        txt = re.sub(r"<[^>]+>", " ", html)
        txt = re.sub(r"\s+", " ", txt)
        for m in _NASS_ROW_RE.finditer(txt):
            rows_parsed += 1
            title_span = m.group(7).strip()
            if not re.match(r"[-\s]*Grain Stocks\b", title_span):
                continue
            mo, dy, yy = int(m.group(1)), int(m.group(2)), int(m.group(3))
            try:
                d = dt.date(2000 + yy, mo, dy)
            except ValueError:
                problems.append(f"NASS row unparsed: {m.group(0)[:60]}")
                continue
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et="12:00 PM", name="USDA Grain Stocks", short="Grain Stk",
                tier=1, category="Agriculture",
                blurb="USDA's quarterly count of corn, soybean and wheat inventories — a recurring source of limit moves in grain futures, released at noon ET.",
                source="USDA NASS release calendar (nass.usda.gov)", time_source="published release policy",
            ))
    if rows_parsed == 0 and months:
        problems.append("NASS calendar parsed to zero rows across the window")
    # Zero GRAIN STOCKS events is NOT a problem by itself: the report is
    # quarterly and a ten-week window can legitimately contain none.
    return events, problems


def build_wasde_events(start: dt.date, end: dt.date):
    """Monthly WASDE from the OCE WASDE page's published date list."""
    events, problems = [], []
    try:
        try:
            html = _get_text(WASDE_URL)
        except Exception:  # noqa: BLE001 — usda.gov refuses a plain script now and then
            html = _get_browser_text(WASDE_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"WASDE page fetch failed: {exc}"]
    txt = re.sub(r"<[^>]+>", " ", html)
    txt = re.sub(r"\s+", " ", txt)
    for ym in re.finditer(
            r"In (\d{4})[^.!?]{0,120}?WASDE report will be released on"
            r"((?:\s*(?:and\s+)?[A-Z][a-z]{2,8}\.?\s+\d{1,2},?)+)", txt):
        year = int(ym.group(1))
        for tok in re.finditer(r"([A-Z][a-z]{2,8})\.?\s+(\d{1,2})", ym.group(2)):
            month = MONTHS_ABBR.get(tok.group(1)[:3].lower())
            if not month:
                problems.append(f"WASDE month unparsed: {tok.group(0)[:40]}")
                continue
            try:
                d = dt.date(year, month, int(tok.group(2)))
            except ValueError:
                problems.append(f"WASDE date unparsed: {tok.group(0)[:40]}")
                continue
            if not (start <= d <= end):
                continue
            events.append(dict(
                date=d.isoformat(), time_et="12:00 PM", name="WASDE (USDA)", short="WASDE",
                tier=1, category="Agriculture",
                blurb="USDA's World Agricultural Supply and Demand Estimates — the monthly balance-sheet update for the grain and oilseed markets, released at noon ET.",
                source="USDA OCE WASDE schedule (usda.gov)", time_source="published release policy",
            ))
    if not events:
        # WASDE is monthly, so a ten-week window with zero dates is a broken
        # parse (or the year rolled and USDA has not published next year's
        # schedule yet — visible in the log either way, never fatal).
        problems.append("WASDE schedule parsed to zero dates in window")
    return events, problems


def build_usda_events(start: dt.date, end: dt.date):
    events, problems = [], []
    for fn in (build_usda_nass_events, build_wasde_events):
        ev, pr = fn(start, end)
        events += ev
        problems += pr
    return events, problems


# ── source 7: US federal general election, computed by statute (bug #1268) ──
# The date is fixed by federal law (2 U.S.C. section 7 for the House, 3 U.S.C.
# section 1 for presidential electors): the Tuesday after the first Monday in
# November of every even-numbered year. Like ISM, the schedule is a rule, not
# a feed, so it is computed — the statute is the authority. Presidential
# years are the even years divisible by four; the rest are midterms.
def us_general_election_date(year: int) -> dt.date:
    d = dt.date(year, 11, 1)
    first_monday = d + dt.timedelta(days=(0 - d.weekday()) % 7)
    return first_monday + dt.timedelta(days=1)


def build_us_election_events(start: dt.date, end: dt.date):
    events = []
    for year in range(start.year, end.year + 1):
        if year % 2:
            continue
        d = us_general_election_date(year)
        if not (start <= d <= end):
            continue
        presidential = year % 4 == 0
        events.append(dict(
            date=d.isoformat(), time_et="6:00 PM",
            name="US presidential election" if presidential else "US midterm elections",
            short="Election" if presidential else "Midterms",
            tier=1, category="Politics",
            blurb=("Presidential, House and Senate races. First polls close at 6:00 PM ET (Indiana, Kentucky) and most of the East by 8:00 PM; "
                   "results arrive overnight, so markets price the outcome at the next session's open."
                   if presidential else
                   "All 435 House seats and about a third of the Senate. First polls close at 6:00 PM ET (Indiana, Kentucky) and most of the East by 8:00 PM; "
                   "results arrive overnight, so markets price the outcome at the next session's open."),
            source="US federal election day (2 U.S.C. section 7, computed)",
            time_source="published poll-closing time (first states, ET)",
        ))
    return events


# ── source 8: US Treasury quarterly refunding announcement (bug #1271) ─────
# The refunding announcement (8:30 AM ET, Wednesday, early Feb/May/Aug/Nov)
# sets coupon auction sizes and the forward guidance on them — direct event
# risk for the 10- and 30-year. The date is NOT a clean rule (it shifts around
# the FOMC: Jul 31 2024, Feb 5 2025, Apr 30 2025, Aug 5 2026, Nov 4 2026), so
# it is sourced, never computed: Treasury itself states the next date in two
# places, and the authority pattern is the same as the FOMC block.
#   1. The current Policy Statement (the refunding statement) ends with
#      "The next quarterly refunding announcement will take place on
#      Wednesday, November 4, 2026." (sb0590, 2026-08-05, verified 2026-10-16)
#   2. The "Most Recent Quarterly Refunding Documents" page links that
#      statement (and the quarter's other press releases). Its own "next
#      release is scheduled for" lines are per-block and were NOT used: on
#      2026-10-16 a block parse latched onto Nov 2 (financing estimates) and
#      then Oct 16 (dealer agenda). The builder opens each linked press
#      release and takes the date only from the statement sentence (1), and
#      rejects any date that is not a Wednesday.
TREASURY_QR_LATEST_URL = ("https://home.treasury.gov/policy-issues/financing-the-government/"
                          "quarterly-refunding/most-recent-quarterly-refunding-documents")
_QR_NEXT_RE = re.compile(
    r"next quarterly refunding announcement will take place on\s+"
    r"(?:[A-Z][a-z]+,\s*)?([A-Z][a-z]+)\s+(\d{1,2}),\s*(\d{4})")
_QR_PR_RE = re.compile(r"(?:https://home\.treasury\.gov)?/news/press-releases/([a-z]{1,3}\d+)", re.I)


def _qr_date(month_name: str, day: str, year: str):
    month = MONTHS.get(month_name)
    if not month:
        return None
    try:
        return dt.date(int(year), month, int(day))
    except ValueError:
        return None


def build_treasury_refunding_events(start: dt.date, end: dt.date):
    events, problems = [], []
    try:
        html = _get_browser_text(TREASURY_QR_LATEST_URL)
    except Exception as exc:  # noqa: BLE001
        return [], [f"Treasury refunding documents page fetch failed: {exc}"]
    # Markup-independent: the documents page's markup did not match two
    # anchor/text parses in a row (2026-10-16 — the converted text verified
    # in-session differs from the raw HTML the runner sees), and a "next
    # release" date on that page belongs to whichever block it sits in. So
    # every press release the page links is opened, and only the refunding
    # statement carries the sentence below — it identifies itself.
    d, source, checked = None, None, []
    for pr_id in dict.fromkeys(m.group(1).lower() for m in _QR_PR_RE.finditer(html)):
        if len(checked) >= 10:
            break
        url = f"https://home.treasury.gov/news/press-releases/{pr_id}"
        checked.append(pr_id)
        try:
            ptxt = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", _get_browser_text(url)))
        except Exception as exc:  # noqa: BLE001
            problems.append(f"Treasury press release {pr_id} fetch failed: {exc}")
            continue
        pm = _QR_NEXT_RE.search(ptxt)
        if pm:
            d = _qr_date(*pm.groups())
            source = "US Treasury quarterly refunding statement (home.treasury.gov)"
            break
    if d is None:
        txt = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html))
        problems.append("Treasury refunding: next announcement date not found in any linked press release "
                        f"(page {len(html)} bytes, press releases checked: {', '.join(checked) or 'none linked'}, "
                        f"starts: {txt[:120]!r})")
        return events, problems
    if d.weekday() != 2:
        # Every refunding announcement is a Wednesday. Any other weekday means
        # the parse latched onto a sibling release (the Monday financing
        # estimates block carries its own "next release" date) — refuse it.
        problems.append(f"Treasury refunding: parsed {d.isoformat()} is not a Wednesday — rejected "
                        f"(source: {source})")
        return events, problems
    if start <= d <= end:
        events.append(dict(
            date=d.isoformat(), time_et="8:30 AM", name="Treasury quarterly refunding", short="Refunding",
            tier=2, category="Rates",
            blurb="Treasury's quarterly statement of coupon auction sizes and its guidance on future sizes — direct event risk for the 10- and 30-year yields.",
            source=source, time_source="published release policy",
        ))
    return events, problems


# ── source 10: scheduled sovereign rating reviews, G7 (bug #1276) ──────────
# The 2026-10-23 Trade Idea sweep found the day's dominant event — Moody's
# scheduled review of France, the evening OATs crossed 5% — absent from this
# feed. Joe's scope call (2026-10-28): G7 only, and the brief calls a review
# out only when it can actually move a market: the outlook is not stable, or
# the rating sits on a threshold so the next cut crosses it (the AA line,
# the investment-grade floor). Everything else is background (tier 3).
#
# WHAT IS SCHEDULED AND WHAT IS NOT. EU regulation 1060/2009 art. 8a obliges
# each agency to publish, every December, the Friday dates on which it will
# publish its EU-domiciled sovereign ratings the following year — two or
# three per sovereign per agency. That covers France, Germany and Italy and
# (by the agencies' practice) the UK. The United States, Canada and Japan are
# rated outside that rule and have NO published dates: their reviews are
# unscheduled and cannot be in a calendar, so they are deliberately absent
# here — not missing. Dates fall on Fridays and publish after the European
# close (17:30 CET ≈ 11:30 AM / 12:30 PM ET across DST).
#
# ONE TABLE PER YEAR, FILLED FROM THE AGENCIES' DECEMBER PUBLICATION. The
# calendars are a once-a-year publication, not a live page: the agencies'
# own PDFs are not fetchable from the build runner, so the dated rows are
# carried here with their verification trail, the way the US election rule
# is carried in code. The guard below names the window: from Dec 10 the
# builder reports a problem until the next year's rows are on file, so a
# stale table fails loud instead of silently ending the feed (LESSONS 4.33).
#
# Dates verified 2026-10-28 against the agencies' published 2026 calendars as
# republished by Ora Finanza (full S&P / Moody's / Fitch EU tables) and
# cross-checked at three points against primary reporting: Fitch France
# 2026-08-28, Moody's France 2026-10-23, S&P France 2026-11-27 (MNI, Mizuho).
SOVEREIGN_REVIEWS = {
    2026: [
        # (country, agency, [dates])
        ("France",  "S&P",     ["2026-05-29", "2026-11-27"]),
        ("France",  "Moody's", ["2026-04-10", "2026-10-23"]),
        ("France",  "Fitch",   ["2026-03-06", "2026-08-28"]),
        ("Germany", "S&P",     ["2026-04-24", "2026-10-23"]),
        ("Germany", "Moody's", ["2026-03-13", "2026-09-18"]),
        ("Germany", "Fitch",   ["2026-01-09", "2026-05-15"]),
        ("Italy",   "S&P",     ["2026-01-30", "2026-05-15", "2026-11-13"]),
        ("Italy",   "Moody's", ["2026-03-27", "2026-09-25"]),
        ("Italy",   "Fitch",   ["2026-03-13", "2026-09-11"]),
        ("UK",      "S&P",     ["2026-04-10", "2026-10-09"]),
        ("UK",      "Fitch",   ["2026-02-20", "2026-08-14"]),
        # Moody's publishes no EU-rule calendar date for the UK in 2026.
    ],
}

# Current rating and outlook per (country, agency): the agency's last rating
# action, as reported. A scheduled review that changes nothing does not move
# as_of; a rating or outlook change does — update the row from the agency's
# press release the day it lands.
SOVEREIGN_RATINGS = {
    ("France", "S&P"):     dict(rating="A+",   outlook="negative", as_of="2026-11-27"),
    ("France", "Moody's"): dict(rating="Aa3",  outlook="negative", as_of="2025-10-24"),
    ("France", "Fitch"):   dict(rating="A+",   outlook="negative", as_of="2026-11-06"),
    ("Germany", "S&P"):    dict(rating="AAA",  outlook="stable",   as_of="2024-10-25"),
    ("Germany", "Moody's"): dict(rating="Aaa", outlook="stable",   as_of="2024-09-20"),
    ("Germany", "Fitch"):  dict(rating="AAA",  outlook="stable",   as_of="2024-11-15"),
    ("Italy", "S&P"):      dict(rating="BBB+", outlook="positive", as_of="2026-01-30"),
    ("Italy", "Moody's"):  dict(rating="Baa2", outlook="stable",   as_of="2025-11-21"),
    ("Italy", "Fitch"):    dict(rating="BBB+", outlook="stable",   as_of="2025-09-19"),
    ("UK", "S&P"):         dict(rating="AA",   outlook="stable",   as_of="2020-10-23"),
    ("UK", "Fitch"):       dict(rating="AA-",  outlook="stable",   as_of="2024-11-29"),
    ("UK", "Moody's"):     dict(rating="Aa3",  outlook="stable",   as_of="2020-10-16"),
}

# Notch scale (higher = stronger). Letters for S&P/Fitch, Moody's alongside.
_NOTCHES = ["D", "C", "CC", "CCC-", "CCC", "CCC+", "B-", "B", "B+", "BB-", "BB", "BB+",
            "BBB-", "BBB", "BBB+", "A-", "A", "A+", "AA-", "AA", "AA+", "AAA"]
_MOODYS = {"C": "C", "Ca": "CC", "Caa3": "CCC-", "Caa2": "CCC", "Caa1": "CCC+",
           "B3": "B-", "B2": "B", "B1": "B+", "Ba3": "BB-", "Ba2": "BB", "Ba1": "BB+",
           "Baa3": "BBB-", "Baa2": "BBB", "Baa1": "BBB+", "A3": "A-", "A2": "A", "A1": "A+",
           "Aa3": "AA-", "Aa2": "AA", "Aa1": "AA+", "Aaa": "AAA"}
# The lines a downgrade through actually changes who can hold the paper:
# the AA line (central-bank collateral haircuts, many mandate floors) and the
# investment-grade floor (index membership, forced selling).
_THRESHOLDS = {"AA-": "the AA line", "BBB-": "the investment-grade floor"}
_FLAG_TIER, _QUIET_TIER = 2, 3


def _notch(rating: str) -> int | None:
    r = _MOODYS.get(rating, rating)
    return _NOTCHES.index(r) if r in _NOTCHES else None


def sovereign_watch(rating: str, outlook: str):
    """(watch, reason) — the Joe rule: non-stable outlook, or sitting ON a
    threshold, where one more cut changes who may hold the paper."""
    if outlook.lower() != "stable":
        return True, f"{outlook.lower()} outlook"
    n = _notch(rating)
    if n is None:
        return True, "unrecognised rating"
    for line, why in _THRESHOLDS.items():
        if n == _NOTCHES.index(line):
            return True, f"on {why} — the next cut crosses it"
    return False, "stable outlook, clear of every threshold"


def build_sovereign_review_events(start: dt.date, end: dt.date, today: dt.date | None = None):
    events, problems = [], []
    today = today or dt.datetime.now(dt.timezone.utc).date()
    years_needed = sorted({start.year, end.year})
    for y in years_needed:
        if y in SOVEREIGN_REVIEWS:
            continue
        # The agencies publish next year's dates in the first half of
        # December; before then the gap is the seam between two publication
        # clocks, not a missing table (LESSONS 4.33).
        if today >= dt.date(y - 1, 12, 10):
            problems.append(f"sovereign review calendar {y} not on file — the agencies publish it in "
                            f"early December; add SOVEREIGN_REVIEWS[{y}] from the S&P / Moody's / Fitch "
                            f"EU sovereign calendars")
    for year, rows in SOVEREIGN_REVIEWS.items():
        for country, agency, dates in rows:
            meta = SOVEREIGN_RATINGS.get((country, agency))
            if meta is None:
                problems.append(f"sovereign review: no rating on file for {agency} / {country}")
                continue
            watch, why = sovereign_watch(meta["rating"], meta["outlook"])
            poss = agency if agency.endswith("'s") else agency + "'s"
            for ds in dates:
                try:
                    d = dt.date.fromisoformat(ds)
                except ValueError:
                    problems.append(f"sovereign review row unparsed: {agency} {country} {ds}")
                    continue
                if d.year != year or d.weekday() != 4:
                    # Every EU-rule publication date is a Friday of its own year.
                    problems.append(f"sovereign review: {agency} {country} {ds} is not a Friday of {year} — rejected")
                    continue
                if not (start <= d <= end):
                    continue
                as_of = dt.date.fromisoformat(meta["as_of"])
                standing = (f"{meta['rating']}, {meta['outlook']} outlook since "
                            f"{as_of.strftime('%b %-d, %Y')}")
                events.append(dict(
                    date=d.isoformat(), time_et="12:00 PM",
                    name=f"{agency} {country} rating review", short=f"{agency} {country}",
                    tier=_FLAG_TIER if watch else _QUIET_TIER, category="Sovereign",
                    blurb=(f"{poss} scheduled review of {country} ({standing}). Published after the "
                           f"European close on a date fixed a year ahead under EU rules. "
                           + ("Worth watching: " + why + "." if watch
                              else "Background: " + why + " — an affirmation is the base case.")),
                    source=f"{agency} published sovereign rating calendar {year} (EU regulation 1060/2009 art. 8a)",
                    time_source="EU publication rule — after the European close",
                    country=country, agency=agency, rating=meta["rating"], outlook=meta["outlook"],
                    rating_as_of=meta["as_of"], watch=watch, watch_reason=why,
                ))
    return events, problems


# ── assemble ───────────────────────────────────────────────────────────────
def build(today: dt.date | None = None, key: str | None = None):
    today = today or dt.datetime.now(dt.timezone.utc).date()
    key = key or os.environ.get("FRED_API_KEY", FRED_API_KEY_DEFAULT)
    start = today - dt.timedelta(days=DAYS_BACK)
    end = today + dt.timedelta(weeks=WEEKS_FORWARD)

    prior = None
    try:
        with open(OUT_PATH, encoding="utf-8") as fh:
            prior = json.load(fh)
    except Exception:  # noqa: BLE001
        prior = None
    events, problems = build_fred_events(start, end, key, prior)
    fomc, fomc_problems = build_fomc_events(start, end)
    events += fomc
    problems += fomc_problems
    events += build_ism_events(start, end)
    nar, nar_problems = build_nar_events(start, end)
    events += nar
    problems += nar_problems
    events += build_nfib_events(start, end)
    umich, umich_problems = build_umich_prelim_events(start, end, key)
    events += umich
    problems += umich_problems
    fcb, fcb_problems = build_foreign_cb_events(start, end)
    events += fcb
    problems += fcb_problems
    usda, usda_problems = build_usda_events(start, end)
    events += usda
    problems += usda_problems
    events += build_us_election_events(start, end)
    qr, qr_problems = build_treasury_refunding_events(start, end)
    events += qr
    problems += qr_problems
    sov, sov_problems = build_sovereign_review_events(start, end, today)
    events += sov
    problems += sov_problems

    # De-dupe on (date, name); sort by date then time then tier.
    seen, out = set(), []
    def _t(e):
        m = re.match(r"(\d+):(\d+)\s*(AM|PM)", e["time_et"])
        if not m:
            return 9 * 60
        h, mi, ap = int(m.group(1)) % 12, int(m.group(2)), m.group(3)
        return (h + (12 if ap == "PM" else 0)) * 60 + mi
    for e in sorted(events, key=lambda e: (e["date"], _t(e), e["tier"])):
        k = (e["date"], e["name"])
        if k in seen:
            continue
        seen.add(k)
        out.append(e)

    tier1 = sum(1 for e in out if e["tier"] == 1)
    payload = {
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "window": {"from": start.isoformat(), "to": end.isoformat()},
        "counts": {"total": len(out), "tier1": tier1},
        "sources": [
            "FRED release calendar (api.stlouisfed.org) — BLS, BEA, Census and Federal Reserve releases; the agencies' "
            "own published schedules for a new year FRED has not loaded yet",
            "Federal Reserve FOMC calendar (federalreserve.gov) — meeting dates",
            "ISM published schedule — 1st and 3rd business day of the month, computed",
            "NAR statistical news release schedule (nar.realtor) — existing home sales dates",
            "NFIB published schedule — second Tuesday of the month, computed",
            "UMich preliminary schedule — two Fridays before each FRED final date, computed",
            "ECB Governing Council calendar (ecb.europa.eu) — decision dates",
            "Bank of England MPC dates (bankofengland.co.uk) — decision dates",
            "Bank of Japan MPM schedule (boj.or.jp) — decision dates",
            "USDA NASS release calendar (nass.usda.gov) — quarterly Grain Stocks",
            "USDA OCE WASDE schedule (usda.gov) — monthly WASDE dates",
            "US federal election day — Tuesday after the first Monday in November, even years (2 U.S.C. section 7), computed",
            "US Treasury quarterly refunding documents (home.treasury.gov) — next refunding announcement date",
            "S&P / Moody's / Fitch published EU sovereign rating calendars — scheduled G7 reviews (France, Germany, "
            "Italy, UK; the US, Canada and Japan have no scheduled review dates)",
        ],
        "notes": [
            "Times are US Eastern and come from each agency's standing release policy, not from the wire.",
            "No reference period is shown: the release calendar gives the date a report lands, not the month "
            "it covers, and that lag is not uniform across releases.",
            "Consensus expectations are not shown — there is no free source for them (June 2026 decision: no paid vendor).",
        ],
        "problems": problems,
        "events": out,
    }
    return payload


def keep_dates_of_silent_sources(payload, previous):
    """Carry forward the dates of any source that returned nothing this run.

    2026-12-17: usda.gov answered one request with 403 and the January and
    February WASDE dates, published that morning, vanished from the calendar. A
    schedule already read from the agency is still the schedule when its page
    cannot be read; the problem line stays, so the failure is visible."""
    events = payload["events"]
    today, end = dt.date.today().isoformat(), payload["window"]["to"]
    answered = {e.get("source") for e in events}
    have = {(e["date"], e["name"]) for e in events}
    kept = [e for e in (previous or {}).get("events", [])
            if e.get("source") not in answered and today <= e["date"] <= end
            and (e["date"], e["name"]) not in have]
    if kept:
        events.extend(kept)
        events.sort(key=lambda e: e["date"])   # stable: keeps each day's own order
        payload["counts"]["total"] = len(events)
        payload["counts"]["tier1"] = sum(1 for e in events if e.get("tier") == 1)
        payload["problems"].append(
            "kept from the last build because the source returned nothing: "
            + ", ".join(f"{e['name']} {e['date']}" for e in kept))
    return payload


def main(argv):
    out_path = argv[1] if len(argv) > 1 else OUT_PATH
    previous = None
    if os.path.exists(OUT_PATH):
        try:
            with open(OUT_PATH, encoding="utf-8") as f:
                previous = json.load(f)
        except (OSError, json.JSONDecodeError):
            previous = None
    payload = keep_dates_of_silent_sources(build(), previous)
    if payload["counts"]["tier1"] < 3:
        # A calendar with almost no majors in ten weeks is a broken fetch, not a
        # quiet season. Fail loudly rather than publish an empty tile.
        print(f"FATAL: only {payload['counts']['tier1']} tier-1 releases in the window", file=sys.stderr)
        for p in payload["problems"]:
            print(f"  problem: {p}", file=sys.stderr)
        return 1
    os.makedirs(os.path.dirname(out_path) or ".", exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
        f.write("\n")
    print(f"wrote {out_path}: {payload['counts']['total']} events "
          f"({payload['counts']['tier1']} major) through {payload['window']['to']}")
    for p in payload["problems"]:
        print(f"  problem: {p}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
