/* "Intuitive Machines, Inc. Class A Common Stock" -> "Intuitive Machines".
   The vendor's registered name carries the share class and legal suffix; a
   table cell shows the company. Same rule as the Paper Portfolio holdings
   (src/v2/pages/PaperPortfolioPage.jsx shortName): strip at a word boundary
   (an unanchored match once turned Sinclair into "S") and drop the
   punctuation it leaves. The full name stays in the cell's tooltip.
   Health sweep 2026-11-19: the Watchlist printed "Intuitive Machines, Inc. …"
   and "Space Exploration Techn…" — the boilerplate pushed the company name
   itself past the ellipsis. */
/* Health sweep 2026-12-02: about 2% of the vendor's registered names come in
   capitals ("PAYCOM SOFTWARE, INC.", "RINGCENTRAL, INC.", "HUBSPOT, INC."),
   so the Paper holdings printed "PAYCOM SOFTWARE" between "Halozyme
   Therapeutics" and "DocuSign". A name with no lower-case letter is set in
   title case; a word of three letters or fewer, or one with no vowel after its
   first letter, is kept as an acronym (AMD, TMS, USCF). Mixed-case names are
   never touched. */
function unShout(s) {
  if (/[a-z]/.test(s) || !/[A-Z]{4}/.test(s)) return s;
  return s.replace(/[A-Z][A-Z'&]*/g, (w) => (w.length <= 3 || !/[AEIOUY]/.test(w.slice(1))
    ? w : w[0] + w.slice(1).toLowerCase()));
}

export default function shortName(name) {
  const s = String(name || '')
    .replace(/,?\s+(Common Stock|Ordinary Shares?|Class [A-C]\b.*|Inc\.?|Corp\.?|Corporation|Incorporated|Holdings?|plc|Ltd\.?|N\.V\.|S\.A\.B\.?(\s+de\s+C\.V\.?)?|S\.A\.)(\s.*)?$/i, '')
    .replace(/[\s,.]+$/, '');
  return unShout(s || String(name || ''));
}
