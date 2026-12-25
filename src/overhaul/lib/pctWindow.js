/* Which history an indicator's percentile pill is ranked against.

   Site default (Joe, 2026-06-10): each indicator's own TRAILING 3 YEARS.

   Exception (Joe, 2026-10-08): the NY Fed corporate bond distress index
   (cmdi) ranks against its FULL history since 2005. The last three years were
   unusually calm for corporate bonds, so a reading at the series' long-run
   median (0.20) ranked in the 90s and the pill read "Distressed" on a market
   that was not distressed. Every surface that ranks, shades or describes a
   pill window reads it from here, so the pill, the chart bands, the tooltips
   and the morning read can never disagree about the basis.

   Second exception (2026-12-02): the 3-month SOFR futures rate (sofr_3m)
   has only been stored since December 2024 — the depth of its feed — so it
   ranks against everything held rather than claim a 3-year range it lacks. */
export const FULL_HISTORY_PCT_IDS = new Set(['cmdi', 'sofr_3m']);

export const DEFAULT_PCT_WINDOW_DAYS = 3 * 365;

export function pctWindowDays(id) {
  return FULL_HISTORY_PCT_IDS.has(id) ? Infinity : DEFAULT_PCT_WINDOW_DAYS;
}

/* "3-year" or "full-history" — reads as "percentile of its 3-year range". */
export function pctWindowLabel(id) {
  return FULL_HISTORY_PCT_IDS.has(id) ? 'full-history' : '3-year';
}

/* Compact form for chips: "3-yr" or "full history". */
export function pctWindowShort(id) {
  return FULL_HISTORY_PCT_IDS.has(id) ? 'full history' : '3-yr';
}

/* The population a window percentile ranks against must be spread evenly in
   time (LESSONS 4.29). Uranium's 3-year window is ~36 Cameco month-ends plus a
   few months of Numerco daily prints, so counting observations let the last
   few months outvote the other two and a half years: the Macro row read 53rd
   (green) while the producer's month-end basis read 81st (amber) — health
   sweep 2026-12-25. A window that is daily lately (>20 points in its newest
   60 days) but too thin to be daily throughout (<250 points) is cut to the
   last observation of each calendar month, the same rule as the producer's
   _stats_window. Dense daily, weekly and monthly series are returned as is.
   `pairs` is the in-window [isoDate, value] list, oldest first.            */
export function evenInTime(pairs) {
  if (!Array.isArray(pairs) || pairs.length === 0 || pairs.length >= 250) return pairs;
  const lastT = Date.parse(String(pairs[pairs.length - 1][0]).slice(0, 10) + 'T00:00:00Z');
  const recentCut = lastT - 60 * 86400000;
  let recent = 0;
  for (const p of pairs) {
    if (Date.parse(String(p[0]).slice(0, 10) + 'T00:00:00Z') >= recentCut) recent += 1;
  }
  if (recent <= 20) return pairs;
  const byMonth = new Map();
  for (const p of pairs) byMonth.set(String(p[0]).slice(0, 7), p);   // last in month wins
  return [...byMonth.keys()].sort().map((k) => byMonth.get(k));
}
