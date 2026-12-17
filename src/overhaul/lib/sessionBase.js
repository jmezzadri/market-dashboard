/* sessionBase — the close a live index quote's day move is measured from.

   2026-12-17: the quote vendor's "previous close" was one session behind for
   the S&P 500, the Dow and the Russell 2000 (it sent Monday's close with
   Wednesday's price), so the banner read "S&P -0.15% Wed close" on a day the
   index rose 1.17%. The stored daily closes were right all along, so they
   decide (LESSONS 4.73: a one-session change compares two consecutive
   sessions):
     - the quote's own session is already on file: the close filed before it;
     - the quote is from a newer session: the vendor's figure, unless it equals
       an OLDER stored close than the newest one, which proves it is stale.
   points: [[ 'YYYY-MM-DD', close ], ...] ascending. */

const NY = 'America/New_York';

export function sessionBase(points, barTs, vendorPrev) {
  const vendor = Number(vendorPrev) > 0 ? Number(vendorPrev) : null;
  const t = barTs ? new Date(barTs) : null;
  if (!Array.isArray(points) || !t || !Number.isFinite(t.getTime())) return vendor;
  const day = t.toLocaleDateString('en-CA', { timeZone: NY });
  const usable = points.filter((p) => Number(p?.[1]) > 0);
  const before = usable.filter((p) => String(p[0]).slice(0, 10) < day);
  if (!before.length) return vendor;
  const prior = Number(before[before.length - 1][1]);
  if (String(usable[usable.length - 1][0]).slice(0, 10) >= day) return prior;
  if (vendor == null) return prior;
  const same = (a, b) => Math.abs(a / b - 1) < 0.00005;
  if (same(vendor, prior)) return vendor;
  const stale = before.slice(-6, -1).some((p) => same(vendor, Number(p[1])));
  return stale ? prior : vendor;
}
