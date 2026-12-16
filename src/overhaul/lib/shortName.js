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
/* Health sweep 2026-12-04: title case flattened the brands that carry an
   inner capital or are written in capitals ("Ringcentral" in the Paper
   holdings, "Hubspot", "Abbvie", "Servicenow", "Cbre", "Epam"). A word on this
   list is printed the way the company writes it. */
const BRAND_CASE = {
  ABBVIE: 'AbbVie', SERVICENOW: 'ServiceNow', HUBSPOT: 'HubSpot', RINGCENTRAL: 'RingCentral',
  DOCUSIGN: 'DocuSign', PAYPAL: 'PayPal', GODADDY: 'GoDaddy', FEDEX: 'FedEx', JETBLUE: 'JetBlue',
  BLACKROCK: 'BlackRock', ONEOK: 'ONEOK', RELX: 'RELX', CBRE: 'CBRE', CACI: 'CACI', EPAM: 'EPAM',
  HEICO: 'HEICO', STAG: 'STAG', QIAGEN: 'QIAGEN', MPLX: 'MPLX', USA: 'USA', NV: 'NV',
};
function unShout(s) {
  if (/[a-z]/.test(s) || !/[A-Z]{4}/.test(s)) return s;
  return s.replace(/[A-Z][A-Z'&]*/g, (w) => BRAND_CASE[w] || (w.length <= 3 || !/[AEIOUY]/.test(w.slice(1))
    ? w : w[0] + w.slice(1).toLowerCase()));
}

/* Health sweep 2026-12-14: fund names spell out "Exchange-Traded Fund"
   ("PIMCO Enhanced Short Maturity Active Exchange-Traded Fund"), so the
   Watchlist cut MINT to "…Maturity Active…". It is printed as "ETF", the way
   every other fund name on the site already reads. */
/* Health sweep 2026-12-16: a foreign company's US line is registered as
   "Infosys Limited American Depositary Shares (Each representing one Ordinary
   Share)". Names ending in Inc., plc or Ltd already lost that tail with the
   suffix; about a third (Infosys, Sanofi, Ericsson, Equinor, Sea) kept all of
   it. The depositary wording goes first, then a closing "Limited". Preferred
   stock ("Depositary Shares" without "American") keeps its name. */
export default function shortName(name) {
  const s = String(name || '')
    .replace(/[\s,]*American Depositary (Shares?|Receipts?)\b.*$/i, '')
    .replace(/\s+(ADS|ADR)('?S)?(\s*\(.*)?$/i, '')
    .replace(/\s+Limited$/i, '')
    .replace(/\bExchange[- ]Traded Fund\b/gi, 'ETF')
    .replace(/,?\s+(Common Stock|Ordinary Shares?|Class [A-C]\b.*|Inc\.?|Corp\.?|Corporation|Incorporated|Holdings?|plc|Ltd\.?|N\.V\.|S\.A\.B\.?(\s+de\s+C\.V\.?)?|S\.A\.)(\s.*)?$/i, '')
    .replace(/[\s,.]+$/, '');
  return unShout(s || String(name || ''));
}
