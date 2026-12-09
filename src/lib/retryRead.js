// retryRead — run an async read again when it fails, a few times, with a short
// pause between tries.
//
// 2026-12-09 (health sweep, LESSONS 9.50): a signed-in stock page rendered
// "—" for its price, its 52-week range, its previous close and its chart
// header. supabase-js serialises every request behind one auth lock; when a
// request holds that lock past 5 seconds the next one "steals" it and the
// holder's query is aborted ("Lock broken by another request with the
// 'steal' option"). The price hooks treated that single abort as final and
// never asked again, so a stock with a perfectly good close on file read as
// having none until the visitor reloaded. A read that can fail on something
// transient is retried before the page says the number is missing.
export default async function retryRead(fn, { tries = 3, delays = [700, 1800] } = {}) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await new Promise((r) => setTimeout(r, delays[Math.min(i, delays.length - 1)]));
    }
  }
  throw lastErr;
}
