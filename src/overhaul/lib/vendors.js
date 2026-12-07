/* Vendor canonicalisation — ONE helper for every page that names a data source.
   Moved out of DataFlowPage on 2026-12-07: the Methodology vendor table grouped
   the manifest's raw vendor strings on its own and listed about fifty rows
   ("FRED (DFF - PCEPILFE YoY)", "TBD (Bloomberg ...)", "n/a (manual SQL)") while
   the Data page counted 23 outside sources. Both now read this grouping
   (LESSONS 9.44 rule 1, 9.47). */

// ─── Vendor canonicalisation ─────────────────────────────────────────────────
// Manifest source_vendor strings are free-text ("Polygon (Massive)",
// "Treasury.gov (computed)", "SEC EDGAR"). Reduce each to a
// canonical vendor name that matches the VENDOR_MONTHLY_COST / blast-radius
// tables in useDataHealth so cost + description aren't hand-typed here.
export const VENDOR_CANON = {
  polygon: 'Polygon Massive',
  'sec edgar': 'SEC EDGAR',
  'alpha vantage': 'Alpha Vantage',
  fred: 'FRED',
  'treasury.gov': 'U.S. Treasury',
  'yahoo finance': 'Yahoo Finance',
  yahoo: 'Yahoo Finance',
  ism: 'ISM',
  shiller: 'Shiller dataset',
  cme: 'CME',
  fdic: 'FDIC',
  zerohedge: 'ZeroHedge',
  'state street': 'State Street SPDR',
  cftc: 'CFTC',
  numerco: 'Numerco',
  alpaca: 'Alpaca (paper)',
  anthropic: 'Anthropic (Claude)',
  'google news rss': 'Google News',
  tradingeconomics: 'TradingEconomics',
  nasdaq: 'Nasdaq / FINRA',
  finra: 'Nasdaq / FINRA',
  wikipedia: 'Wikipedia + iShares',
  invesco: 'Invesco QQQ holdings',
};

// Vendor strings that mean "computed in-house" — these are NOT external
// sources; their elements belong in the Engines column.
export const INHOUSE_VENDOR = new Set([
  'n/a', 'n', 'self', 'macrotilt', 'macrotilt engine', 'macrotilt producers', 'tbd', '',
]);

export function vendorBase(raw) {
  if (!raw) return '';
  // Take the text before the first '(', '+', or '/' and lowercase it, so
  // "Polygon (Massive)", "FINRA" and "Shiller / multpl.com"
  // all reduce to a single canonical key.
  return String(raw).split(/[(+/]/)[0].trim().toLowerCase();
}
export function canonVendor(raw) {
  const base = vendorBase(raw);
  if (!base || INHOUSE_VENDOR.has(base)) return null; // in-house → not a source
  if (VENDOR_CANON[base]) return VENDOR_CANON[base];
  // Prefix match — "zerohedge premium" → "zerohedge", "shiller …" → "shiller".
  for (const key of Object.keys(VENDOR_CANON)) {
    if (base.startsWith(key)) return VENDOR_CANON[key];
  }
  // Title-case the cleaned base as a last resort.
  const clean = String(raw).split(/[(+/]/)[0].trim();
  return clean || null;
}
export function isInhouseVendor(raw) {
  const r = String(raw || '').trim().toLowerCase();
  if (r === '' || r.startsWith('n/a')) return true; // "n/a (user-generated)" etc. — in-house, never an external source
  return INHOUSE_VENDOR.has(vendorBase(raw));
}
// Some computed feeds list MULTIPLE upstream vendors in one string
// ("Yahoo + ZeroHedge RSS + Wikipedia + iShares"). canonVendor
// returns only the first; this returns EVERY canonical vendor named in the
// string so an engine node can trace back to all the sources it is built from.
export function allCanonVendors(raw) {
  if (!raw) return [];
  const out = [];
  String(raw).split('+').forEach((tok) => {
    const v = canonVendor(tok);
    if (v && !out.includes(v)) out.push(v);
  });
  return out;
}

// Manifest element `name`s that are engine outputs regardless of category.
export const ENGINE_NAMES = new Set([
  'indicator_history',
]);
// The trading scanner's computed outputs — an engine, not a vendor pull.
export const SCANNER_ENGINE_NAMES = new Set(['latest_scan', 'scanner-v5-daily', 'wide_universe']);

/* The outside sources behind the manifest, grouped exactly as the Data page's
   source column groups them: infrastructure (ops) and engine outputs are left
   out, and an element whose vendor is in-house belongs to no source.
   Returns [{ vendor, members }] sorted by member count, then name. */
export function externalSources(elements) {
  const by = new Map();
  (elements || []).forEach((e) => {
    if (!e || typeof e !== 'object' || !e.name || e.category === 'ops') return;
    if (ENGINE_NAMES.has(e.name) || SCANNER_ENGINE_NAMES.has(e.name)) return;
    const v = canonVendor(e.source_vendor);
    if (!v) return;
    if (!by.has(v)) by.set(v, []);
    by.get(v).push(e);
  });
  return [...by.entries()]
    .map(([vendor, members]) => ({ vendor, members }))
    .sort((a, b) => b.members.length - a.members.length || a.vendor.localeCompare(b.vendor));
}
