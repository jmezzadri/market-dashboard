/* TickerSearch — header search box with Google/Yahoo-Finance-style
   autocomplete. As you type a symbol or company name it suggests matching
   stocks from the ticker_reference table (13k US tickers, browser-readable),
   ranked by market cap. Enter or click opens that ticker's detail page.

   2026-10-29 audit: a search with no match showed nothing at all, and Enter
   then sent the reader to a page for a symbol that does not exist. The menu
   now always answers — "Searching…", the matches, or "No US-listed stock
   matches …" — and says where a pick goes. Enter opens the highlighted
   match (the exact symbol leads the list); with no match it stays put. */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { marketMatches, openMarket } from '../lib/tapeSearch';
import shortName from '../lib/shortName';
import { normSymbol } from '../../lib/symbol';

const termOf = (s) => String(s || '').trim().replace(/[%,()]/g, '');

export default function TickerSearch({ className = '', autoFocus = false }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [res, setRes] = useState([]);
  const [open, setOpen] = useState(false);
  // 'idle' | 'searching' | 'done' | 'error' — what the menu says when empty
  const [phase, setPhase] = useState('idle');
  const [doneFor, setDoneFor] = useState('');
  const [hi, setHi] = useState(0);
  const boxRef = useRef(null);
  const timer = useRef(null);
  const reqId = useRef(0);
  const enterPending = useRef(false);
  /* Enter reads refs, never the last render's state. 2026-10-30 live check:
     clear the box, type "spy", press Enter at once — nothing happened, because
     the keystroke handler still held the cleared box's "idle" state. The menu's
     current list and the text it answers live here, and the text in the box is
     read from the box itself. */
  const shown = useRef({ term: '', list: [] });
  const latestTerm = useRef('');

  useEffect(() => {
    const term = termOf(q);
    if (!term) { shown.current = { term: '', list: [] }; setRes([]); setOpen(false); setPhase('idle'); return; }
    clearTimeout(timer.current);
    setPhase('searching');
    setOpen(true);
    timer.current = setTimeout(async () => {
      const id = ++reqId.current;
      // The exact symbol is asked for separately and leads the list, so
      // Enter on "F" opens Ford — not the largest company whose name or
      // symbol merely contains an F (2026-10-29).
      const [{ data, error }, { data: exactRows }] = await Promise.all([
        supabase
          .from('ticker_reference')
          .select('ticker,name,market_cap')
          .or(`ticker.ilike.${term}%,name.ilike.%${term}%`)
          .order('market_cap', { ascending: false, nullsFirst: false })
          .limit(8),
        /^[A-Za-z.-]{1,7}$/.test(term)
          ? supabase.from('ticker_reference').select('ticker,name,market_cap').eq('ticker', term.toUpperCase()).limit(1)
          : Promise.resolve({ data: [] }),
      ]);
      // Drop out-of-order responses, and any answer to text no longer in the
      // box — a pending Enter must never open the top match of an older term.
      if (id !== reqId.current || term !== latestTerm.current) return;
      const exact = exactRows || [];
      const rest = (data || []).filter((r) => !exact.some((x) => x.ticker === r.ticker));
      // Banner instruments (Bitcoin, gold, the 10-year …) follow an exact
      // stock symbol and lead every other match (lib/tapeSearch.js).
      const mkts = marketMatches(term);
      const list = [...exact, ...mkts, ...rest].slice(0, 8);
      shown.current = { term, list };
      if (enterPending.current) {
        enterPending.current = false;
        if (list.length) { go(list[0]); return; }
      }
      // The reference record's market cap is struck at the close on the day
      // the record was fetched, on a slow rotation (LESSONS 4.49): NVDA read
      // $5.2T here at a $156 close while its own page said $3.77T
      // (2026-11-17 sweep). The figure shown is stock_facts' cap — shares x
      // the last close, the same number the stock page and Watchlist show;
      // a name with no such row shows no cap rather than a stale one. The
      // reference cap still only orders the matches.
      let capOf = {};
      const stockSyms = list.filter((r) => r.ticker).map((r) => r.ticker);
      if (stockSyms.length) {
        const { data: facts } = await supabase.from('stock_facts')
          .select('ticker,market_cap').in('ticker', stockSyms);
        (facts || []).forEach((f) => { const c = Number(f.market_cap); if (Number.isFinite(c) && c > 0) capOf[f.ticker] = c; });
        if (id !== reqId.current || term !== latestTerm.current) return;
        if (enterPending.current) { enterPending.current = false; go(list[0]); return; }
      }
      const priced = list.map((r) => (r.market ? r : { ...r, market_cap: capOf[r.ticker] ?? null }));
      shown.current = { term, list: priced };
      setRes(priced);
      setPhase(error ? 'error' : 'done');
      setDoneFor(term);
      setOpen(true);
      setHi(0);
    }, 140);
    return () => clearTimeout(timer.current);
  }, [q]);

  useEffect(() => {
    // Clicking away closes the menu AND clears the box: text left behind with
    // no menu under it read as a search still in force (2026-11-16 check).
    const h = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        enterPending.current = false; latestTerm.current = '';
        setOpen(false); setQ(''); setRes([]);
      }
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  // A pick is a stock row ({ ticker }) or a banner instrument ({ market }).
  const go = (pick) => {
    if (!pick) return;
    enterPending.current = false; latestTerm.current = '';
    setQ(''); setRes([]); setOpen(false);
    if (pick.market) { openMarket(pick.market); return; }
    const t = pick.ticker || pick;
    navigate(`/ticker/${normSymbol(t)}`);
  };

  const onChange = (e) => {
    latestTerm.current = termOf(e.target.value);
    enterPending.current = false; // typing after Enter means the reader is not done
    setQ(e.target.value);
  };

  /* Enter opens the highlighted match when the menu already answers the text
     in the box. Pressed before the matches arrive, it waits for them and opens
     the top one — the exact symbol when there is one — instead of navigating to
     whatever was typed ("apple" used to open /ticker/APPLE). With no match it
     stays put and the menu says so. */
  const onKey = (e) => {
    if (e.key === 'Escape') { setOpen(false); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!open || !shownRows.length) return;
      e.preventDefault();
      setHi((h) => (e.key === 'ArrowDown' ? Math.min(h + 1, shownRows.length - 1) : Math.max(h - 1, 0)));
      return;
    }
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const term = termOf(e.currentTarget.value);
    if (!term) return;
    if (shown.current.term === term) {
      const pick = shown.current.list[hi] || shown.current.list[0];
      if (pick) go(pick);
      return;
    }
    enterPending.current = true;
  };

  /* While the next search runs, the menu shows only the earlier matches that
     ALSO match the text now in the box — never a row the new text rules out
     (2026-11-23 check: type "app" then "x" and Apple stayed listed, faded,
     under "Searching…"). With none left it says "Searching…" and nothing
     else. The list may be incomplete until the answer lands; it is never
     wrong. */
  const liveTerm = termOf(q).toLowerCase();
  const shownRows = phase === 'searching'
    ? res.filter((r) => (r.market
      ? marketMatches(liveTerm).some((m) => m.market === r.market)
      : String(r.ticker || '').toLowerCase().startsWith(liveTerm) || String(r.name || '').toLowerCase().includes(liveTerm)))
    : res;

  const fmtCap = (c) => { const n = Number(c); if (!Number.isFinite(n) || n <= 0) return ''; if (n >= 1e12) return '$' + (n/1e12).toFixed(1) + 'T'; if (n >= 1e9) return '$' + (n/1e9).toFixed(1) + 'B'; if (n >= 1e6) return '$' + (n/1e6).toFixed(0) + 'M'; return ''; };

  return (
    /* 2026-10-28: the box's width and placement belong to the header that
       holds it (styles/redesign.css), not to an inline style here — the
       editorial header gives it 260px, the terminal header 280px with a
       prompt and a blinking cursor, the phone its own full-width row. */
    <div ref={boxRef} className={`mt-tickersearch ${className}`}>
      <span className="rd-search-prompt" aria-hidden="true">&gt;</span>
      <svg className="rd-search-glyph" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      <input
        autoFocus={autoFocus}
        value={q}
        onChange={onChange}
        onKeyDown={onKey}
        onFocus={() => { if (res.length) setOpen(true); }}
        placeholder="Search ticker or company"
        aria-label="Search tickers"
        spellCheck={false}
        autoComplete="off"
        /* 2026-09-01: was an inline style object with borderRadius 999 and a
           hardcoded 13px. Inline beats every stylesheet, so chrome-v13 could
           not touch it and the search stayed a cream-era pill on a v13 page.
           This is one of the 147 inline style objects the redesign is retiring:
           a style that cannot be themed is a style that will drift. */
        className="v13-search-input rd-search-input"
      />
      <span className="rd-search-cursor" aria-hidden="true" />
      {open && q.trim() && (
        <div className={`rd-search-menu${phase === 'searching' && shownRows.length ? ' is-stale' : ''}`} role="listbox" aria-label="Matching stocks and markets" aria-busy={phase === 'searching' ? 'true' : undefined}>
          {shownRows.length > 0 ? (
            <>
              {shownRows.map((r, i) => (
                <div
                  key={r.market ? `m:${r.market}` : r.ticker}
                  role="option"
                  aria-selected={i === hi}
                  onMouseDown={() => go(r)}
                  onMouseEnter={() => setHi(i)}
                  className={`rd-search-item${i === hi ? ' is-hi' : ''}`}
                >
                  <span className="rd-search-tk">{r.market ? r.label : r.ticker}</span>
                  <span className="rd-search-nm">{r.market ? 'Market · opens its chart' : shortName(r.name) || r.name}</span>
                  <span className="rd-search-cap">{r.market ? '' : fmtCap(r.market_cap)}</span>
                </div>
              ))}
              <div className="rd-search-foot">
                {phase === 'searching' ? <>Searching&hellip;</> : <>A stock opens its page, a market its chart · ↑ ↓ to move, Enter to open</>}
              </div>
            </>
          ) : phase === 'searching' ? (
            <div className="rd-search-empty">Searching…</div>
          ) : phase === 'error' ? (
            <div className="rd-search-empty">Search is not answering right now — try again in a moment.</div>
          ) : (
            <div className="rd-search-empty">No US-listed stock, fund or market matches &ldquo;{doneFor}&rdquo;. Try the ticker symbol or the company&rsquo;s name.</div>
          )}
        </div>
      )}
    </div>
  );
}
