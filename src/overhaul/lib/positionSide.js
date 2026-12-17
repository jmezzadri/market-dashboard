/* positionSide — which way a market's reported position points, in words.

   Two separate facts (health sweep 2026-12-17, LESSONS 9.57):
     the SIDE is the sign of the net position — long above zero, short below;
     the PERCENTILE is where that net sits in its own 3-year history.
   The Macro rows used to print LONG or SHORT from the percentile alone, so the
   2-year Treasury read LONG while speculators were net short 24% of open
   interest, and crude read SHORT while they were net long.

   Futures rows are speculators, as a share of open interest (CFTC). The two
   credit rows are primary dealers' inventory in $bn (New York Fed). */

export const isDealer = (m) => Boolean(m?.dealerUnit);

export function netSize(m, v = m?.specNet) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const a = Math.abs(Number(v)).toFixed(1);
  return isDealer(m) ? `$${a}bn` : `${a}%`;
}

export function sideOf(m) {
  const v = m?.specNet;
  if (v == null || !Number.isFinite(Number(v))) return null;
  const r = Number(Number(v).toFixed(1));
  return r > 0 ? 'long' : r < 0 ? 'short' : 'flat';
}

/* One or two sentences for the pop-up. Four extremes, not two: near the top of
   its range a market can still be net short, and near the bottom net long. */
export function positionRead(m, ordinal) {
  const { market, spec } = m || {};
  const who = isDealer(m) ? 'Primary dealers' : 'Speculators';
  if (spec == null) return `No ranked position history for ${market}.`;
  const side = sideOf(m);
  if (!side) return `${who} are at the ${ordinal} percentile of the last three years.`;
  const size = side === 'flat' ? 'flat' : `net ${side} ${netSize(m)}${isDealer(m) ? '' : ' of open interest'}`;
  const base = `${who} are ${size}, the ${ordinal} percentile of the last three years.`;
  if (isDealer(m)) {
    if (spec >= 90) return `${base} Inventory is near its heaviest in three years, so dealers have less room to take on more bonds.`;
    if (spec <= 10) return `${base} Inventory is near its lightest in three years, so dealers have room to take on more bonds.`;
    return `${base} Inventory is inside its usual range.`;
  }
  if (spec >= 90) {
    return side === 'short'
      ? `${base} They are still short, but by close to the least in three years: most of the short position has already been bought back, so there is less of that buying left to come.`
      : `${base} That is a crowded long, close to the largest in three years. Most of the buyers are already in, and crowded positions tend to unwind sharply.`;
  }
  if (spec <= 10) {
    return side === 'short'
      ? `${base} That is a crowded short, close to the largest in three years. Crowded shorts tend to be bought back sharply.`
      : `${base} They are still long, but by close to the least in three years: most of the sellers have already sold, which leaves room for the position to be rebuilt.`;
  }
  return `${base} That is inside its usual range: no crowded extreme this week.`;
}
