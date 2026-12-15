/* calendarWindow — "1 week", "1 month", "1 year" are calendar spans measured
   from the last close on or before the same date that far back (LESSONS 4.58).
   One definition, used by the stock page and the Watchlist. */
export function shiftIso(iso, { days = 0, months = 0, years = 0 }) {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  const t = new Date(Date.UTC(y + years, m - 1 + months, 1));
  const dim = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, dim));          // Mar 31 less a month is Feb 28/29, not Mar 3
  t.setUTCDate(t.getUTCDate() - days);
  return t.toISOString().slice(0, 10);
}
