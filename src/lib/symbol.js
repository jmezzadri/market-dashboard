/* One way to tidy a stock symbol everywhere (LESSONS 4.77). Symbols are
   capitals, except that a preferred share is written with a small p between the
   company and the series: BACpK is Bank of America's Series K. Upper-casing it
   gives BACPK, which is nothing, so 450 preferreds that the search box lists
   opened "Symbol not found". "Hp" is still HP. Anything without that exact shape is upper-cased. */
export function normSymbol(s) {
  const t = String(s || '').trim();
  return /^([A-Z]+p[A-Z]|[A-Z]{2,}p)$/.test(t) ? t : t.toUpperCase();
}

/* Yahoo's spelling: BF.B -> BF-B, BACpK -> BAC-PK. */
export function yahooSymbol(s) {
  const t = normSymbol(s);
  return t.replace(/^([A-Z]+)p([A-Z]?)$/, '$1-P$2').replace(/\.([A-Z])$/, '-$1');
}
