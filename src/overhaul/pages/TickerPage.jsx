/* TickerPage — the per-symbol cockpit (rebuilt 2026-10-13, Joe: "a compact
   cockpit showing performance, technicals and risk, then info about the
   stock"). Everything is sourced from feeds that exist today:
   - prices_eod (daily history)      → price, chart, 52-week range, returns,
                                        realized vol, drawdown, beta vs SPY
   - ticker_reference (daily)        → name, industry (SIC), market cap,
                                        shares, HQ, employees, listed, site
   - corporate actions (Polygon)     → dividends, splits, dividend yield
   - FINRA short interest            → short interest, days to cover
   - LSE 1-minute bars               → live price during the session
   - ticker_events + Google News     → headlines
   No scanner feed is read here (the scanner pages are retired). */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import '../styles/cream-system.css';
import '../styles/ticker-v12.css';
// v13 last — it overrides the page's own v12 stylesheet.
import '../styles/v13.css';
import '../styles/pages-v13.css';
import { useParams, useNavigate } from 'react-router-dom';
import { latestTradingSessionDate, sessionCloseHM } from '../../lib/freshnessClock';
import BigHistoryChart from '../components/BigHistoryChart';
import TradingViewChart, { tvSymbolFor } from '../components/TradingViewChart';
import FreshnessChip from '../components/FreshnessChip';
import useLseLive from '../../hooks/useLseLive';
import Tip from '../components/Tip';
import useMassiveTickerInfo from '../../hooks/useMassiveTickerInfo';
import useTickerPositioning from '../../hooks/useTickerPositioning';
import { useTickerEvents } from '../../hooks/useTickerEvents';
import useTickerTechnicalsLive from '../../hooks/useTickerTechnicalsLive';
import useTickerDeepDive from '../../hooks/useTickerDeepDive';
import { SITE_NAME } from '../chrome/siteNav';
import useTickerSuggestions from '../../hooks/useTickerSuggestions';
import useTickerEodHistory from '../../hooks/useTickerEodHistory';
import useTickerEodPrice from '../../hooks/useTickerEodPrice';
import shortName from '../lib/shortName';
import { isAboutTicker, companyKeys } from '../lib/newsRelevance';
import { shiftIso } from '../lib/calendarWindow';
import { normSymbol } from '../../lib/symbol';
import jsonOnce from '../lib/jsonOnce';
import { stampLive } from '../lib/quoteStamp';

function sma(rows, period) {
  const out = [];
  let sum = 0;
  for (let i = 0; i < rows.length; i++) {
    sum += rows[i].close;
    if (i >= period) sum -= rows[i - period].close;
    out.push([rows[i].date, i >= period - 1 ? sum / period : null]);
  }
  return out;
}

/* Wilder 14-day RSI over a [{date, close}] series. Returns [date, rsi|null]
   aligned 1:1 — null during the warm-up window. Same method as the engine. */
function rsiWilder(rows, period = 14) {
  const out = rows.map((r) => [r.date, null]);
  if (rows.length <= period) return out;
  let gain = 0, loss = 0;
  for (let i = 1; i <= period; i++) {
    const ch = rows[i].close - rows[i - 1].close;
    if (ch >= 0) gain += ch; else loss -= ch;
  }
  let avgGain = gain / period, avgLoss = loss / period;
  const rsiNow = () => (avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss));
  out[period] = [rows[period].date, rsiNow()];
  for (let i = period + 1; i < rows.length; i++) {
    const ch = rows[i].close - rows[i - 1].close;
    const g = ch >= 0 ? ch : 0, l = ch < 0 ? -ch : 0;
    avgGain = (avgGain * (period - 1) + g) / period;
    avgLoss = (avgLoss * (period - 1) + l) / period;
    out[i] = [rows[i].date, rsiNow()];
  }
  return out;
}

const TFS = ['1M', '3M', '6M', '1Y', '5Y', 'Max'];

/* Beta vs a benchmark from two [{date, close}] daily series: covariance of
   daily returns over variance of benchmark returns, over the trailing
   `lookback` overlapping sessions. Returns null when the overlap is too thin
   to be meaningful (< 120 sessions ≈ 6 months). Standard market-model beta —
   display-only, feeds no score. */
function betaVsBench(rows, benchRows, lookback = 252, minPairs = 121) {
  if (!rows?.length || !benchRows?.length) return null;
  const bench = new Map(benchRows.map((r) => [r.date, r.close]));
  const pairs = [];
  for (const r of rows) {
    const b = bench.get(r.date);
    if (r.close != null && b != null) pairs.push([r.close, b]);
  }
  const win = pairs.slice(-Math.max(lookback + 1, 0));
  if (win.length < minPairs) return null;
  const rs = [], rb = [];
  for (let i = 1; i < win.length; i++) {
    rs.push(win[i][0] / win[i - 1][0] - 1);
    rb.push(win[i][1] / win[i - 1][1] - 1);
  }
  const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
  const ms = mean(rs), mb = mean(rb);
  let cov = 0, varB = 0;
  for (let i = 0; i < rs.length; i++) {
    cov += (rs[i] - ms) * (rb[i] - mb);
    varB += (rb[i] - mb) * (rb[i] - mb);
  }
  if (varB <= 0) return null;
  return cov / varB;
}

/* Dividend yield from the stored corporate-actions rows (Polygon pipeline):
   annualize the latest REGULAR cash dividend by its declared frequency
   (falling back to a trailing-12-month sum when frequency is absent), divided
   by the last close. Returns { value, note }:
     value  — fraction (0.031 = 3.1%) or null
     note   — 'none'  → no dividends on record (render "None")
              'stale' → last dividend > ~13 months ago (render "—")
              null    → value is current */
function divYieldFromRecords(dividends, price) {
  const rows = (dividends || []).filter((d) => d.cash_amount != null);
  if (!rows.length) return { value: null, note: 'none' };
  // Regular cash dividends only — specials (SC/LT/ST) don't annualize.
  const regular = rows.filter((d) => !d.dividend_type || d.dividend_type === 'CD');
  if (!regular.length || !(price > 0)) return { value: null, note: 'none' };
  const latest = regular[0]; // hook returns ex-date DESC
  const exDate = latest.ex_dividend_date ? new Date(`${latest.ex_dividend_date}T00:00:00Z`) : null;
  if (exDate && (Date.now() - exDate.getTime()) > 400 * 24 * 3600 * 1000) {
    return { value: null, note: 'stale' };
  }
  const freq = Number(latest.frequency);
  let annual = null;
  if (Number.isFinite(freq) && freq > 0) {
    annual = Number(latest.cash_amount) * freq;
  } else {
    const cutoff = Date.now() - 366 * 24 * 3600 * 1000;
    annual = regular
      .filter((d) => d.ex_dividend_date && new Date(`${d.ex_dividend_date}T00:00:00Z`).getTime() >= cutoff)
      .reduce((s, d) => s + Number(d.cash_amount || 0), 0);
    if (!(annual > 0)) return { value: null, note: 'stale' };
  }
  return { value: annual / price, note: null };
}

/* Curated overlay universe for the compare box (all carried in prices_eod with
   ~6y of history), grouped for the dropdown. The user can also type ANY ticker
   into the box — it isn't limited to this list. */
const OVERLAY_UNIVERSE = [
  ['Indexes', [['SPY', 'S&P 500'], ['QQQ', 'Nasdaq 100'], ['IWM', 'Russell 2000'], ['DIA', 'Dow 30'], ['VTI', 'US total market'], ['EFA', 'Developed ex-US'], ['EEM', 'Emerging markets']]],
  ['Sectors', [['XLK', 'Technology'], ['XLF', 'Financials'], ['XLE', 'Energy'], ['XLV', 'Health care'], ['XLI', 'Industrials'], ['XLY', 'Consumer disc.'], ['XLP', 'Consumer staples'], ['XLU', 'Utilities'], ['XLB', 'Materials'], ['XLRE', 'Real estate'], ['XLC', 'Communications']]],
  ['Commodities & FX', [['GLD', 'Gold'], ['SLV', 'Silver'], ['USO', 'Crude oil'], ['UNG', 'Natural gas'], ['DBC', 'Commodities'], ['UUP', 'US dollar']]],
  ['Bonds & rates', [['TLT', '20y+ Treasuries'], ['IEF', '7-10y Treasuries'], ['AGG', 'US agg bonds'], ['HYG', 'High-yield'], ['LQD', 'Inv-grade credit'], ['TIP', 'TIPS']]],
  ['Volatility', [['VIXY', 'VIX futures']]],
  ['Mega-caps', [['AAPL', 'Apple'], ['MSFT', 'Microsoft'], ['NVDA', 'Nvidia'], ['AMZN', 'Amazon'], ['GOOGL', 'Alphabet'], ['META', 'Meta'], ['TSLA', 'Tesla'], ['JPM', 'JPMorgan'], ['V', 'Visa'], ['UNH', 'UnitedHealth'], ['XOM', 'Exxon'], ['JNJ', 'J&J'], ['WMT', 'Walmart'], ['PG', 'P&G']]],
];
const BENCH_LABEL = Object.fromEntries(OVERLAY_UNIVERSE.flatMap(([, items]) => items));
/* ---------- formatters ---------- */

function fmt(v, decimals = 2) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  /* Prices always render the full decimal count ($7.70, never $7.7) — every
     call on this page is a price; standard quote convention (2026-07-28). */
  return Number(v).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
function fmt$(v, decimals = 2) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  if (Math.abs(n) >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
  if (Math.abs(n) >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (Math.abs(n) >= 1e3) return `$${(n / 1e3).toFixed(0)}K`;
  return `$${n.toFixed(decimals)}`;
}
function fmtVol(v) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
  return Math.round(n).toLocaleString();   // the vendor's volumes carry fractions (CCRP read "avg 735.737", 2026-12-14)
}
function fmtPct(v, decimals = 1) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  const s = n.toFixed(decimals);
  // A move that rounds to zero prints "0.0%", never "-0.0%" or "+0.0%" (LESSONS 9.42 rule 4).
  if (Number(s) === 0) return `${(0).toFixed(decimals)}%`;
  return `${n >= 0 ? '+' : ''}${s}%`;
}
function fmtPctFraction(v, decimals = 1) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  return fmtPct(Number(v) * 100, decimals);
}
function fmtMcap(v) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9)  return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6)  return `$${(n / 1e6).toFixed(0)}M`;
  return `$${n.toLocaleString()}`;
}
/* What a quote shown under a CLOSED market's headline actually is, from the
   time of its bar in New York: before 9:30 a pre-market trade, after the 16:00
   closing print an after-hours trade, otherwise the session's last trade. Only an open market
   makes it "Live". */
function closedQuoteLabel(barTs, marketOpen, marketLastSession) {
  if (marketOpen === true) return 'Live';
  if (!barTs) return 'Last trade';
  const t = new Date(barTs);
  if (Number.isNaN(t.getTime())) return 'Last trade';
  /* A quote from before the market's latest session is named by its own day
     (LESSONS 9.39): VAL, which stopped trading on Nov 30, read "After hours
     $78.14 0.00%" on Monday Dec 7 (2026-12-07 health sweep). */
  const barDay = t.toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  if (marketLastSession && barDay < marketLastSession) return `Last trade ${fmtDateShort(barDay)}`;
  const hm = t.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' });
  if (hm < '09:30') return 'Pre-market';
  // The closing auction prints at the close minute (16:00:0x, or 13:00:0x on
  // a half day), so after hours starts one minute later.
  const afterHM = sessionCloseHM(barDay) === '13:00' ? '13:01' : '16:01';
  if (hm >= afterHM) return 'After hours';
  return 'Last trade';
}

function fmtDateShort(s) {
  if (!s) return '—';
  try {
    // Date-only values (YYYY-MM-DD, e.g. a trade_date) must be read in UTC,
    // otherwise a browser west of UTC renders them one calendar day early
    // ("May 29" close shows as "May 28"). Force UTC so the displayed day
    // matches the stored session date.
    const d = new Date(s.length === 10 ? `${s}T00:00:00Z` : s);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  } catch { return '—'; }
}
function fmtTimeAgo(s) {
  if (!s) return '—';
  try {
    const t = new Date(s).getTime();
    const diffH = (Date.now() - t) / 3.6e6;
    if (diffH < 1)    return `${Math.round(diffH * 60)}m ago`;
    if (diffH < 24)   return `${Math.round(diffH)}h ago`;
    const days = Math.round(diffH / 24);
    if (days <= 14)   return `${days}d ago`;
    return fmtDateShort(s);
  } catch { return '—'; }
}

/* ---------- score model (canonical — mirrors the nightly engine) ----------

   The displayed MacroTilt Score is the engine's ADDITIVE score, not a
   weighted average. The four components contribute points that sum to the
   badge. The rule text and thresholds below are the engine's own calibrated
   values, so the page can never disagree with how a name was actually scored. */
const INSIDER_RULES = {
  A: 'A C-suite officer bought on the open market, lifting their personal stake by at least 10% and worth at least $100,000.',
  B: "Open-market insider buying over the last 30 days added up to at least 0.05% of the company's market value.",
  C: 'Three or more different insiders bought on the open market within the 30-day window.',
};
/* Positive ceiling each component can contribute — used only to size its bar. */
const SCORE_CAPS = { Insider: 4, Technicals: 1 };

/* The engine fades insider points for age: full weight through day 15, then a
   straight line down to zero at day 31. Returns the share of full weight left. */
function insiderActionLabel(payload) {
  const code = (payload?.transaction_code || payload?.transaction_type || '').toString().toUpperCase();
  if (code.includes('P') || code === 'BUY')  return { label: 'BUY',  cls: 'mt-tag--calm' };
  if (code.includes('S') || code === 'SELL') return { label: 'SELL', cls: 'mt-tag--extreme' };
  return { label: code || '—', cls: 'mt-tag--range' };
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVis(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`${className} rv${vis ? ' in' : ''}`} {...rest}>{children}</Tag>;
}

/* ---------- main component ---------- */

/* A move that rounds to zero at two decimals is printed and coloured as zero:
   no arrow, no sign, neither colour (LESSONS 9.42 rule 4; PFE read a green
   "▲ $0.00 (0.00%)" on 2026-11-27 while the Watchlist read a neutral 0.0%). */
const isFlatMove = (pct, abs) => Math.abs(Number(pct)) < 0.005 && Math.abs(Number(abs)) < 0.005;
const moveDir = (pct, abs) => (isFlatMove(pct, abs) ? 'flat' : pct >= 0 ? 'up' : 'down');
const moveArrow = (pct, abs) => (isFlatMove(pct, abs) ? '' : pct >= 0 ? '▲ ' : '▼ ');
const moveSign = (pct, abs) => (isFlatMove(pct, abs) ? '' : pct > 0 ? '+' : pct < 0 ? '−' : '');

export default function TickerPage() {
  const { symbol } = useParams();
  const sym = normSymbol(symbol);
  const navigate = useNavigate();

  const info = useMassiveTickerInfo(sym);
  // The tab names the company once it is known (the shell sets "AAPL —
  // MacroTilt" on arrival; this adds the name — 2026-10-29).
  useEffect(() => {
    if (sym && info?.name) document.title = `${sym} · ${info.name} — ${SITE_NAME}`;
  }, [sym, info?.name]);
  const events = useTickerEvents({ daysBack: 90 });
  const tech = useTickerTechnicalsLive(sym);
  const deep = useTickerDeepDive(sym);
  const eod = useTickerEodPrice(sym);
  const histAll = useTickerEodHistory(sym);
  const spyHist = useTickerEodHistory(sym === 'SPY' ? null : 'SPY'); // benchmark
  const positioning = useTickerPositioning(sym);

  const [tf, setTf]   = useState('1Y');
  const [show50, setShow50]       = useState(false);
  const [show200, setShow200]     = useState(false);
  const [showVol, setShowVol]     = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [chartMode, setChartMode] = useState('mt'); // 'mt' = our chart, 'tv' = TradingView
  const [showRsi, setShowRsi]       = useState(false);
  const [compareSym, setCompareSym] = useState('');
  const [fromDate, setFromDate]     = useState('');   // custom range start (YYYY-MM-DD)
  const [toDate, setToDate]         = useState('');    // custom range end
  const compareHist = useTickerEodHistory(compareSym || null);
  /* The chart fills whatever height the side column takes, so the two tiles
     always end on the same line (Joe 2026-10-13: no asymmetric tiles). The
     chart body is measured and the chart drawn to that height. */
  const chartBodyRef = useRef(null);
  const [chartH, setChartH] = useState(330);
  useEffect(() => {
    const el = chartBodyRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    /* 2026-11-03 (Joe: "I clicked to add the 200d MA and the whole chart kept
       growing and broke the page"): the body was measured and the SVG drawn to
       the FULL body height, but with an overlay on the chart also renders a
       legend under the SVG. Body = SVG + legend, so every measurement came back
       one legend taller, the SVG was redrawn taller, and the page grew ~800px a
       second without end. The SVG now gets the body height MINUS whatever the
       chart renders besides the SVG, so content height == body height and the
       measurement is a fixed point. */
    const ro = new ResizeObserver(([e]) => {
      const h = Math.floor(e.contentRect.height);
      const svg = el.querySelector('svg');
      const inner = el.firstElementChild;
      const extra = svg && inner ? Math.max(0, Math.ceil(inner.scrollHeight - svg.getBoundingClientRect().height)) : 0;
      const target = h - extra;
      if (target > 200) setChartH((cur) => (Math.abs(cur - target) > 1 ? target : cur));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [chartMode]);


  const eventsForSym = events.byTicker?.get?.(sym) || { news: [], insider: [], congress: [], darkpool: [] };

  /* Industry classification (SIC description) from the daily reference feed.
     There is no sector feed on the site; unknown renders nothing, never a
     made-up label (Joe 2026-10-13: "there is no equity sector"). */
  const sector  = deep?.ref?.sic_description || null;
  /* Single price anchor: prices_eod (real last close + its trade_date) is
     canonical so the header price, the chart, and the freshness chip all
     agree on one date. */
  const price   = eod?.last_close ?? 0;
  /* Whether a REAL price exists anywhere. The `?? 0` above keeps the chart and
     the derived maths from blowing up on a null, but a rendered "$0.00" is a
     substituted number, which we never show (LESSONS 4.4) — a covered symbol
     with no stored close yet (fresh listing, thin name) gets an em-dash. */
  const hasPrice = eod?.last_close != null;
  /* Day move. Two rules, both learned the hard way:
     (a) never guess a unit. The old code multiplied a snapshot change by 100
         when |x| < 1, which turns a real +0.4% into +40%. universe_snapshots
         stores close and prev_close, so the percentage is computed, not
         inferred — and `perc_change` is NULL on every row anyway.
     (b) never fall back to 0. A missing change is an em-dash; a green
         "+0.00%" is a substituted number (LESSONS 4.4). */
  const chgPct  = eod?.day_pct != null ? Number(eod.day_pct) : null;
  const hasChg  = Number.isFinite(chgPct);
  const prevClose = eod?.prev_close ?? null;
  const chgAbs = hasChg && hasPrice ? (prevClose != null ? (price - prevClose) : (price * chgPct) / (100 + chgPct)) : 0;
  const priceAsOf = eod?.trade_date || null;
  // A prices_eod row dated later than the latest COMPLETED NYSE session is an
  // in-progress (intraday) print from the same-day Yahoo fallback — it is NOT
  // a close yet. Label it "intraday" until the 4 PM ET bell, then "close".
  const _completedSession = latestTradingSessionDate();
  const _completedIso = _completedSession
    ? _completedSession.toLocaleDateString('en-CA', { timeZone: 'America/New_York' })
    : null;
  const isIntraday = !!(priceAsOf && _completedIso && priceAsOf > _completedIso);
  const asOfVerb = isIntraday ? 'intraday' : 'close';
  const exchange  = deep?.ref?.primary_exchange || info?.exchange || null;
  /* Market cap waterfall (2026-07-20): the retiring UW snapshot only covers
     its own ≥$1B flickering universe, which left names like PBF blank.
     ticker_reference (daily Massive cron, ~13K tickers) now backstops it. */
  /* The reference record's market cap is shares x the vendor's close on the
     day the record was fetched, and records refresh on a slow rotation (13.7K
     of 14.1K were over a week old on 2026-11-12: NVDA read $5.20T at $173.73,
     i.e. at its Oct 28 price). Re-price the same share count at the close this
     page shows, so the cap moves with the price beside it. */
  const refShares = Number(deep?.ref?.weighted_shares_outstanding);
  

  /* Live price — LSE 1-minute bars (display only; ~10 s behind the tape,
     shared server cache). Uncovered names (LSE carries ~4,000 US stocks +
     major ETFs) render an em-dash — never a substituted number
     (Joe 2026-07-27; LESSONS 4.4). */
  const lseLive = useLseLive(sym && sym !== 'SPY' ? [sym, 'SPY'] : [sym], { enabled: !!sym });
  const liveQ = lseLive.bySymbol?.[sym] || null;
  const livePrice = liveQ && liveQ.covered && liveQ.price != null ? liveQ.price : null;
  /* Move vs the last COMPLETED close. Preference order matters:
     1. the base the QUOTE PROVIDER shipped with the price (Yahoo's
        chartPreviousClose). Price and base then come from one observation of
        one instrument at one moment — they cannot disagree.
     2. prev_close, when our stored row is itself an intraday print.
     3. the stored last close.
     (2) and (3) are a table lookup that can be a session behind the quote;
     (1) cannot. KLIC on 2026-08-18 is the case in point. */
  const liveBase = (liveQ?.prevClose != null && liveQ.prevClose > 0)
    ? liveQ.prevClose
    : (isIntraday ? prevClose : (price || null));
  const livePct = livePrice != null && liveBase > 0 ? ((livePrice / liveBase) - 1) * 100 : null;
  /* Live-first hero (Joe 2026-07-28): while the market is OPEN and the live
     feed covers this name, the live price is the headline number — nobody
     leads with yesterday's close during trading hours. The official close
     demotes to the small reference line. Closed market, uncovered names, or
     a missing base keep the close-first block unchanged. */
  const liveHero = lseLive.marketOpen === true && livePrice != null && livePct != null;
  /* A closed-market quote OLDER than the close this page already shows is not
     news: CCRP (one trade a day) read "Last trade Nov 6 $18.96 +0.08%" under
     its Dec 11 close, the +0.08% being Dec 11's move (health sweep
     2026-12-14). Such a quote is dropped and the line names the close. */
  const quoteDay = liveQ?.barTs ? (() => { const t = new Date(liveQ.barTs); return Number.isNaN(t.getTime()) ? null : t.toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); })() : null;
  const staleQuote = lseLive.marketOpen !== true && !!(quoteDay && priceAsOf && quoteDay < priceAsOf);
  const marketcap = (refShares > 0 && (liveHero ? livePrice : price) > 0)
    ? refShares * (liveHero ? livePrice : price)
    : (deep?.ref?.market_cap ?? null);
  /* 2026-11-12 (Joe, on NVDA at 10am: "Why would you have a chart that shows
     173, yesterday's close?"): while the market is open the stored history ends
     at yesterday's close. The chart, its header and the day stats must show
     TODAY's session, so the live price becomes the chart's last point and the
     stats that still describe the prior session say so. */
  const todayEt = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  const liveSession = liveHero && !!priceAsOf && priceAsOf < todayEt;

  /* Price chart — REAL daily history from prices_eod. SMAs are computed over
     the full history then sliced to the visible window so they're accurate at
     the left edge. Volume, moving-average, event, and compare overlays are all
     toggled by the buttons under the chart. */
  const tfMap = { '1M': 21, '3M': 63, '6M': 126, '1Y': 252, '5Y': 1260, Max: 100000 };
  const hist = histAll.rows || [];
  /* During the session, the live price is today's point for the 52-week
     range and the performance table too, and the S&P column is measured to
     SPY's live price over the same days (2026-11-12). */
  const histLive = useMemo(
    () => (liveSession ? [...hist, { date: todayEt, close: livePrice, high: livePrice, low: livePrice, live: true }] : hist),
    [hist, liveSession, todayEt, livePrice],
  );
  const spyLiveQ = lseLive.bySymbol?.SPY;
  const spyRowsLive = useMemo(() => {
    const rows = spyHist.rows || [];
    const lp = spyLiveQ && spyLiveQ.covered ? spyLiveQ.price : null;
    if (!liveSession || !(lp > 0) || !rows.length || rows[rows.length - 1].date >= todayEt) return rows;
    return [...rows, { date: todayEt, close: lp }];
  }, [spyHist.rows, spyLiveQ, liveSession, todayEt]);

  /* Key stats — sourced from data that actually exists for the scanner's
     discovery names. universe_snapshots only covers the large-cap universe, so
     small-caps (NEWT, ANNX, XRN, …) have no snap row and every snap-sourced
     stat blanked out. The real values are in prices_eod (the latest daily bar)
     and the scan row (52-week range, market cap, IV). */
  const lastBar = hist.length ? hist[hist.length - 1] : null;
  const hi52 =     (histLive.length ? Math.max(...histLive.slice(-252).map((r) => (r.high ?? r.close))) : null);
  const lo52 =     (histLive.length ? Math.min(...histLive.slice(-252).map((r) => (r.low ?? r.close))) : null);
  const avgVol =
    // The 30 sessions BEFORE the last bar, the same window as the Technicals row.
    (hist.length > 1 ? hist.slice(-31, -1).reduce((s, r) => s + (r.volume || 0), 0) / Math.min(30, hist.length - 1) : null);
  /* Beta + dividend yield are computed from data we already store — a year of
     daily closes vs SPY (prices_eod) and the Polygon corporate-actions rows.
     The old IV Rank / IV 30d tiles are gone with the UW feed (retires 8/12). */
  const beta1y = useMemo(
    // A stock listed less than a year ago has no trailing year: measure it since
    // listing (min 60 sessions) and say so on the row, never a bare dash (2026-11-11, SPCX).
    () => (sym === 'SPY' ? 1 : betaVsBench(hist, spyHist.rows || [], 252, hist.length < 253 ? 61 : 121)),
    [sym, hist, spyHist.rows],
  );
  const divYield = useMemo(
    () => divYieldFromRecords(deep?.dividends, price),
    [deep?.dividends, price],
  );
  const sma50Full  = useMemo(() => sma(hist, 50), [hist]);
  const sma200Full = useMemo(() => sma(hist, 200), [hist]);
  const rsiFull    = useMemo(() => rsiWilder(hist, 14), [hist]);
  const customRange = Boolean(fromDate || toDate);
  const windowRows = useMemo(() => {
    if (customRange) {
      return hist.filter((r) => (!fromDate || r.date >= fromDate) && (!toDate || r.date <= toDate));
    }
    const n = tfMap[tf] || 252;
    const rows = hist.slice(Math.max(0, hist.length - n));
    return liveSession ? [...rows, { date: todayEt, close: livePrice, live: true }] : rows;
  }, [hist, tf, customRange, fromDate, toDate, liveSession, todayEt, livePrice]);
  const windowDates = useMemo(() => new Set(windowRows.map((r) => r.date)), [windowRows]);
  const series   = useMemo(() => windowRows.map((r) => [r.date, r.close]), [windowRows]);
  // 2026-12-04 (health sweep, LESSONS 9.45): the line takes the colour of the
  // move it DRAWS — last point against first in the selected window — not of
  // the last session. AAPL's 1Y chart (+22%) was drawn red because Thursday
  // was -1.2%. Falls back to the day's move only when there is no window.
  const windowUp = useMemo(() => {
    const vals = series.map((p) => Number(p[1])).filter(Number.isFinite);
    if (vals.length > 1) return vals[vals.length - 1] >= vals[0];
    return !(chgPct < 0);
  }, [series, chgPct]);
  const sma50Win  = useMemo(() => sma50Full.filter(([d]) => windowDates.has(d)), [sma50Full, windowDates]);
  const sma200Win = useMemo(() => sma200Full.filter(([d]) => windowDates.has(d)), [sma200Full, windowDates]);
  const rsiWin    = useMemo(() => rsiFull.filter(([d]) => windowDates.has(d)), [rsiFull, windowDates]);
  const volumeWin = useMemo(() => windowRows.filter((r) => !r.live).map((r) => [r.date, r.volume]), [windowRows]);
  const compareSeries = useMemo(() => (compareHist.rows || []).map((r) => [r.date, r.close]), [compareHist.rows]);
  const chartEvents = useMemo(() => {
    if (!windowRows.length) return [];
    const dates = windowRows.map((r) => r.date);
    const snapDate = (iso) => {
      if (!iso) return null;
      const d = String(iso).slice(0, 10);
      let best = null;
      for (const wd of dates) { if (wd <= d) best = wd; else break; }
      return best;
    };
    const evs = [];
    // Only the score-driving open-market BUYS — the same filings shown inside
    // the Insider score card, so the chart, the score, and the table agree.
    (eventsForSym.insider || [])
      .filter((e) => insiderActionLabel(e.payload || {}).label === 'BUY')
      .forEach((e) => {
        const p = e.payload || {};
        const d = snapDate(p.transaction_date || e.event_ts);
        if (!d) return;
        const shares = Number(p.amount) || null;
        const val = Number(p.value) || (shares && p.price ? shares * Number(p.price) : null);
        evs.push({ date: d, label: `Insider buy${val ? ` ${fmt$(val, 0)}` : ''}`, color: 'var(--mt-up)' });
      });
    return evs;
  }, [windowRows, eventsForSym]);

  const overlays = [];
  if (show50)  overlays.push({ points: sma50Win,  color: 'var(--mt-accent)', label: '50d SMA', dash: '5 3' });
  if (show200) overlays.push({ points: sma200Win, color: 'var(--mt-warn)',   label: '200d SMA', dash: '5 3' });


  /* ---- Performance / risk, all from the stored daily history ---- */
  /* The S&P column is the S&P 500 index itself (2026-12-21, health sweep).
     It was SPY's price, which falls by the dividend on each ex-date: in the
     week to Fri Dec 18 (SPY ex $2.34 that day) every stock page printed the
     S&P's week as +3.1% while the index rose 3.3%. The index closes come from
     the same file as the market tape; during the session today's point is the
     last index close moved by SPY's live change. SPY's own closes remain the
     fallback while the file loads. */
  const [spxRows, setSpxRows] = useState(null);
  useEffect(() => {
    let cancelled = false;
    jsonOnce('/indicator_history.json')
      .then((d) => {
        const pts = d?.spx_index?.points;
        if (!cancelled && Array.isArray(pts) && pts.length) {
          setSpxRows(pts.filter((q) => Array.isArray(q) && Number(q[1]) > 0).map(([date, close]) => ({ date: String(date).slice(0, 10), close: Number(close) })));
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  const benchRowsLive = useMemo(() => {
    if (!spxRows || !spxRows.length) return spyRowsLive;
    const lastSpx = spxRows[spxRows.length - 1];
    // On SPY's own page the benchmark history is not fetched separately: SPY's
    // own closes and live price move the index point (2026-12-21: the S&P
    // column there stopped at Friday's close while SPY ran to today).
    const lp = sym === 'SPY' ? (liveSession ? livePrice : null) : (spyLiveQ && spyLiveQ.covered ? spyLiveQ.price : null);
    const spyAtLast = closeAt(sym === 'SPY' ? hist : (spyHist.rows || []), lastSpx.date);
    if (liveSession && lp > 0 && spyAtLast > 0 && lastSpx.date < todayEt) {
      return [...spxRows, { date: todayEt, close: lastSpx.close * (lp / spyAtLast) }];
    }
    return spxRows;
  }, [spxRows, spyRowsLive, spyLiveQ, spyHist.rows, liveSession, todayEt, sym, hist, livePrice]);
  const perf = useMemo(() => perfTable(histLive, benchRowsLive), [histLive, benchRowsLive]);
  const risk = useMemo(() => riskStats(hist), [hist]);

  const newsEvents = useMemo(
    () => [...(eventsForSym.news || [])].sort((a, b) => (b.event_ts || '').localeCompare(a.event_ts || '')),
    [eventsForSym.news],
  );
  const companyName = info.name || '';
  // 2026-11-05 (Joe, SPCX): the news endpoint ANDs the company phrase with the
  // ticker, and the security's legal name ("Space Exploration Technologies
  // Corp. Class A Common Stock") is in no headline — so the company request
  // came back with one IPO-calendar page and replaced the ticker-only request,
  // which had real coverage. Search by ticker alone.
  const liveNews = useLiveTickerNews(sym, '', true);
  const symbolNews = useMemo(
    () => mergeTickerNews(newsEvents, liveNews.items, sym, companyKeys(companyName)),
    [newsEvents, liveNews.items, sym, companyName],
  );
  // 2026-12-16: headlines about some companies never print the symbol (Infosys,
  // Greif's class B), so a symbol search alone said "No recent headlines".
  // 2026-12-23 (health sweep): searching the name only when the symbol search
  // left NOTHING was too narrow. A symbol that is also an exchange suffix
  // (DE = Frankfurt ".DE", and the like) brings back ten other companies'
  // Frankfurt listings, all filtered out, so Deere showed one week-old headline
  // while that morning's "Deere stock" stories went unread. The company name is
  // now searched whenever the symbol search leaves fewer than three headlines,
  // both lists are merged, and the search uses the name without "& Company".
  const symbolNewsLoading = liveNews.loading || events.loading || info.loading;
  // The search wants the name people write: "Deere", not "Deere & Company".
  const newsName = shortName(companyName).replace(/,?\s*(&\s*)?(Company|Co\.?)$/i, '').trim();
  const nameNews = useLiveTickerNews(sym, newsName,
    !symbolNewsLoading && !!newsName && symbolNews.length < 3);
  const mergedNews = symbolNews.length >= 3 ? symbolNews
    : mergeTickerNews(newsEvents, [...liveNews.items, ...nameNews.items], sym, companyKeys(companyName));

  /* ---- Does this symbol exist at all? (Joe 2026-07-30) ----------------
     /ticker/APPL (a typo for AAPL) used to render the entire page shell —
     $0.00 price, empty chart, empty company overview, empty news — because
     nothing here asked the question. A symbol is REAL if any of our own
     sources carries it: the reference list (~13K US listings), a stored
     close, or stored daily history.
     Nothing at all, once every one of those has finished loading, means the
     symbol is not one we cover — say so instead of drawing zeros. */
  const resolveLoading = deep.loading || eod.loading || histAll.loading;
  const symbolKnown = !!(
    deep?.ref ||
    eod?.last_close != null ||
    (histAll.rows || []).length > 0 ||
    info?.name
  );
  /* A failed reference read is NOT evidence of absence — if the lookup itself
     errored (offline, RLS, PostgREST hiccup) fall through to the normal page
     rather than telling the user a real symbol doesn't exist. */
  const unknownSymbol = !!sym && !resolveLoading && !symbolKnown && !deep.error && !eod?.error;
  const suggestions = useTickerSuggestions(sym, { enabled: unknownSymbol, limit: 4 });

  if (unknownSymbol) {
    return (
      <UnknownTicker
        sym={sym}
        suggestions={suggestions}
        onBack={() => navigate(-1)}
        onPick={(t) => navigate(`/ticker/${t}`)}
      />
    );
  }

  const finra = positioning?.finra || null;
  const sharesOut = deep?.ref?.weighted_shares_outstanding ?? deep?.ref?.share_class_shares_outstanding ?? null;
  const headPrice = liveHero ? livePrice : (hasPrice ? price : null);
  const hasRange = headPrice != null && lo52 != null && hi52 != null && hi52 > lo52;
  const rangePos = hasRange ? Math.min(100, Math.max(0, ((headPrice - lo52) / (hi52 - lo52)) * 100)) : null;

  return (
    <div className="home-v12 v13 ticker-v12">
      <div className="wrap">
      {/* Back row */}
      <div className="tk-backrow">
        <button type="button" className="mt-btn mt-btn--ghost" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <FreshnessChip elementId="market-prices_eod-daily" variant="label" title="Daily price history (closing prices)" />
      </div>

      {/* ── Tape: one dense strip — identity · price · live · range · reference ── */}
      <Reveal as="section" className="tk-tape">
        <div className="tk-tape-id">
          <h1 className="tk-symbol">{sym}</h1>
          <div className="tk-tape-idtext">
            {/* Loading is a skeleton, never a sentence or a dash that reads as an
                answer (LESSONS 9.13; Muse 2026-10-29 item 1, ticker hero 10-30). */}
            {/* The company, as the Watchlist names it; the registered name with its
                share class is the tooltip (health sweep 2026-11-26: SPCX's
                "…Corp. Class A Common Stock" ran to three lines). */}
            <div className="tk-name" title={info.name || undefined}>{info.loading ? <span className="rd-skel rd-skel--line is-short" /> : (info.name ? shortName(info.name) : sym)}</div>
            <div className="tk-meta">
              {sector && <span>{sector}</span>}
              {sector && exchange && <span className="lm-flowfootsep" />}
              {exchange && <span>{exchange}</span>}
            </div>
          </div>
        </div>

        <div className="tk-tape-price">
          {liveHero ? (
            <>
              <div className="tk-price num">${fmt(livePrice, 2)}</div>
              <div className={`tk-priceΔ num ${moveDir(livePct, livePrice - liveBase)}`}>
                {moveArrow(livePct, livePrice - liveBase)}${Math.abs(livePrice - liveBase).toFixed(2)} ({moveSign(livePct, livePrice - liveBase)}{Math.abs(livePct).toFixed(2)}%) today
              </div>
              <div className="tk-liveline num">
                <FreshnessChip elementId="market-lse_intraday-live" variant="dot" />
                {/* The quote's own time, and "delayed" when it trails the clock —
                    the same stamp as the banner (NF29, 2026-12-28 weekly check:
                    at 9:41 AM the SPY header said LIVE beside a 9:02 AM quote). */}
                <span className="tk-livelabel">{stampLive(liveQ?.barTs, liveQ?.fetchedAt)}</span>
                <span>{isIntraday ? <>vs prev close ${fmt(liveBase, 2)}</> : <>vs close{priceAsOf ? <> {fmtDateShort(priceAsOf)}</> : null} ${fmt(liveBase, 2)}</>}</span>
              </div>
            </>
          ) : (
            <>
              <div className="tk-price num">{hasPrice ? `$${fmt(price, 2)}` : resolveLoading ? <span className="rd-skel rd-skel--v" /> : '—'}</div>
              {hasPrice && hasChg && (
                <div className={`tk-priceΔ num ${moveDir(chgPct, chgAbs)}`}>
                  {moveArrow(chgPct, chgAbs)}${Math.abs(chgAbs).toFixed(2)}{' '}
                  ({moveSign(chgPct, chgAbs)}{Math.abs(Number(chgPct)).toFixed(2)}%)
                  <span className="tk-chgsession">{isIntraday ? ' today' : (priceAsOf ? ` · ${fmtDateShort(priceAsOf)}` : '')}</span>
                </div>
              )}
              <div className="tk-liveline num">
                {liveQ && !staleQuote ? (
                  <>
                    <FreshnessChip elementId="market-lse_intraday-live" variant="dot" />
                    {livePrice != null ? (
                      <>
                        {/* "Live" is a claim about the session (LESSONS 4.32). With the
                            market closed this line is an extended-hours or last
                            trade, and it says which (2026-10-29: SPY read "LIVE"
                            at 9:40 PM). */}
                        <span className="tk-livelabel">{closedQuoteLabel(liveQ?.barTs, lseLive.marketOpen, (spyHist.rows || []).length ? spyHist.rows[spyHist.rows.length - 1].date : null)}</span> ${fmt(livePrice, 2)}
                        {livePct != null && (
                          <span className={moveDir(livePct, 0)}>{' '}{moveSign(livePct, 0)}{Math.abs(livePct).toFixed(2)}%</span>
                        )}
                      </>
                    ) : (
                      <><span className="tk-livelabel">{lseLive.marketOpen === true ? 'Live' : 'Quote'}</span> <span className="tk-livedim">no quote</span></>
                    )}
                  </>
                ) : (
                  <span className="tk-livedim">{priceAsOf ? `${asOfVerb} ${fmtDateShort(priceAsOf)}` : ''}{prevClose != null ? ` · prev ${fmt(prevClose, 2)}` : ''}</span>
                )}
              </div>
            </>
          )}
        </div>

        <div className="tk-tape-range">
          <div className="tk-tape-l">52-week range</div>
          {hasRange ? (
            <>
              <div className="tk-range" style={{ '--pos': `${rangePos}%` }}>
                <span className="num">${fmt(lo52, 2)}</span>
                <span className="tk-range-track"><span className="tk-range-mark" /></span>
                <span className="num">${fmt(hi52, 2)}</span>
              </div>
              <div className="tk-tape-s num">
                <span className="down">{(((headPrice / hi52) - 1) * 100).toFixed(1)}% vs high</span>
              </div>
            </>
          ) : resolveLoading ? <span className="rd-skel rd-skel--line is-short" /> : <div className="tk-tape-s">—</div>}
        </div>

        <div className="tk-tape-ref">
          {/* While live, today's open, range and volume are not in our feed yet:
              the stored bar is the PRIOR session, and it says so rather than
              posing as today's (2026-11-12). Prev close is the close the live
              move is measured from. */}
          <TapeStat loading={resolveLoading} label={liveSession ? `${fmtDateShort(priceAsOf)} open` : 'Open'} value={lastBar?.open != null ? `$${fmt(lastBar.open, 2)}` : '—'} />
          <TapeStat loading={resolveLoading} label={liveSession ? `${fmtDateShort(priceAsOf)} range` : 'Day range'} value={lastBar?.low != null && lastBar?.high != null ? `${fmt(lastBar.low, 2)} – ${fmt(lastBar.high, 2)}` : '—'} />
          <TapeStat loading={resolveLoading} label="Prev close" value={liveSession ? `$${fmt(liveBase, 2)}` : (prevClose != null ? `$${fmt(prevClose, 2)}` : '—')} />
          <TapeStat loading={resolveLoading} label={liveSession ? `${fmtDateShort(tech?.vol_date || priceAsOf)} volume` : 'Volume'} value={fmtVol(tech?.vol_last ?? lastBar?.volume)} sub={(tech?.vol_avg30 ?? avgVol) ? `30-day avg ${fmtVol(tech?.vol_avg30 ?? avgVol)}` : null} />
          <TapeStat loading={resolveLoading} label="Mkt cap"   value={fmtMcap(marketcap)} />
          <TapeStat loading={resolveLoading} label="Shares out" value={fmtVol(sharesOut)} />
          <TapeStat loading={resolveLoading} label="Div yield" value={deep?.loading || deep?.error ? '—' : divYield.value != null ? `${(divYield.value * 100).toFixed(2)}%` : (divYield.note === 'none' ? 'None' : '—')} />
          <TapeStat loading={resolveLoading} label="Short int." value={finra?.short_interest_float_pct != null ? `${Number(finra.short_interest_float_pct).toFixed(1)}%` : '—'} sub={finra?.days_to_cover != null ? `${Number(finra.days_to_cover).toFixed(1)}d to cover` : null} />
        </div>
      </Reveal>

      {/* ── Main row: chart · performance / technicals / risk ── */}
      <div className="tk-mainrow">
      {/* Price chart */}
      <Reveal as="section" className="tk-chartsec">
        <article className="mt-card tk-chartcard">
          <div className="mt-sectionhead tk-charthead">
            <div>
              <div className="mt-eyebrow">Price history</div>
              <div className="mt-h2">
                {liveSession ? `$${fmt(livePrice, 2)}` : hasPrice ? `$${fmt(price, 2)}` : resolveLoading ? <span className="rd-skel rd-skel--v" /> : '—'} <span className="tk-windowlabel">{chartMode === 'tv' ? '· TradingView · candles · intraday · indicators · drawing tools' : `· ${customRange ? 'custom range' : `${tf} window`}${liveSession ? ' · live today' : (priceAsOf ? ` · ${asOfVerb} ${fmtDateShort(priceAsOf)}` : '')}`}</span>
              </div>
            </div>
            <div className="tk-chartmodes" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-8)', alignItems: 'center', justifyContent: 'flex-end' }}>
              <div className="mt-pillgroup">
                <button
                  type="button"
                  className={`mt-pill ${chartMode === 'mt' ? 'on' : ''}`}
                  onClick={() => setChartMode('mt')}
                >
                  MacroTilt
                </button>
                <button
                  type="button"
                  className={`mt-pill ${chartMode === 'tv' ? 'on' : ''}`}
                  onClick={() => setChartMode('tv')}
                >
                  TradingView
                </button>
              </div>
              {chartMode === 'mt' && (
                <div className="mt-pillgroup">
                  {TFS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`mt-pill ${(!customRange && tf === k) ? 'on' : ''}`}
                      onClick={() => { setTf(k); setFromDate(''); setToDate(''); }}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {chartMode === 'tv' ? (
            <TradingViewChart symbol={tvSymbolFor(sym, exchange)} height={500} />
          ) : (
          <>
          <div className="tk-chartbody" ref={chartBodyRef}>
          {histAll.loading ? (
            <span className="rd-skel rd-skel--chart" aria-label="Price history loading" />
          ) : series.length ? (
            <BigHistoryChart
              points={series}
              accent={windowUp ? 'var(--mt-up)' : 'var(--mt-down)'}
              height={chartH}
              freq="D"
              overlays={overlays}
              volume={showVol ? volumeWin : null}
              rsi={showRsi ? rsiWin : null}
              events={showEvents ? chartEvents : []}
              compareData={compareSym ? compareSeries : null}
              compareLabel={BENCH_LABEL[compareSym] || compareSym}
              compareAccent="var(--mt-ink-2)"
              yFormat={(v) => `$${fmt(v, 2)}`}
            />
          ) : (
            <div style={{ height: 320, display: 'grid', placeItems: 'center', color: 'var(--mt-ink-3)' }}>
              No price history on file for {sym}.
            </div>
          )}
          </div>
          <div className="tk-overlay" data-layout="natural">
            <button type="button" className={`mt-btn ${show50 ? 'on' : ''}`} onClick={() => setShow50((v) => !v)}>
              {show50 ? '✓ ' : '+ '}50-day avg
            </button>
            <button type="button" className={`mt-btn ${show200 ? 'on' : ''}`} onClick={() => setShow200((v) => !v)}>
              {show200 ? '✓ ' : '+ '}200-day avg
            </button>
            <button type="button" className={`mt-btn ${showVol ? 'on' : ''}`} onClick={() => setShowVol((v) => !v)}>
              {showVol ? '✓ ' : '+ '}Volume
            </button>
            <button type="button" className={`mt-btn ${showRsi ? 'on' : ''}`} onClick={() => setShowRsi((v) => !v)}>
              {showRsi ? '✓ ' : '+ '}RSI
            </button>
            <button type="button" className={`mt-btn ${showEvents ? 'on' : ''}`} onClick={() => setShowEvents((v) => !v)}>
              {showEvents ? '✓ ' : '+ '}Insider buys
            </button>
            <input
              list="tk-overlay-list"
              className="mt-btn tk-compareinput"
              placeholder="+ Compare (type any ticker)"
              value={compareSym}
              onChange={(e) => setCompareSym(normSymbol(e.target.value))}
            />
            <datalist id="tk-overlay-list">
              {OVERLAY_UNIVERSE.flatMap(([group, items]) =>
                items.filter(([t]) => t !== sym).map(([t, label]) => (
                  <option key={t} value={t}>{`${label} · ${group}`}</option>
                )),
              )}
            </datalist>
            {compareSym && (
              <button type="button" className="mt-btn" onClick={() => setCompareSym('')}>✕ {compareSym}</button>
            )}
          </div>
          <div className="tk-daterange" data-layout="natural">
            <span className="mt-eyebrow">Custom range</span>
            <input type="date" className="mt-btn tk-dateinput" value={fromDate}
              max={toDate || undefined} onChange={(e) => setFromDate(e.target.value)} />
            <span className="tk-daterange-sep">to</span>
            <input type="date" className="mt-btn tk-dateinput" value={toDate}
              min={fromDate || undefined} onChange={(e) => setToDate(e.target.value)} />
            {customRange && (
              <button type="button" className="mt-btn" onClick={() => { setFromDate(''); setToDate(''); }}>Clear</button>
            )}
          </div>
          </>
          )}
        </article>
      </Reveal>


        <div className="tk-side">
          {/* Performance */}
          <article className="mt-card tk-panel">
            <div className="tk-panelhead">
              <div className="mt-eyebrow">Performance</div>
              {/* Price return: closes only, dividends not added back (2026-12-07: this read
                  "total return" while Methodology and the code both say price). */}
              {/* 2026-12-21 (weekly check): the S&P column is the index itself now,
                  not SPY's price, so SPY's own page shows it too — the gap is the
                  dividends SPY pays out, which the index never drops. */}
              <span className="tk-panelnote">price return · vs S&amp;P 500 index</span>
            </div>
            <table className="tk-ptable num">
              <thead><tr><th /><th className="tk-asis">{sym}</th><th>S&amp;P</th><th>+/−</th></tr></thead>
              <tbody>
                {perf.map((r) => (
                  <tr key={r.label}>
                    <td className="tk-ptable-l">{r.label}</td>
                    <td className={toneOf(r.ret)}>{fmtPctFraction(r.ret)}</td>
                    <td className={toneOf(r.bench)}>{fmtPctFraction(r.bench)}</td>
                    <td className={toneOf(r.rel)}>{fmtPctFraction(r.rel)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <div className="tk-sidepair">
          {/* Technicals */}
          <article className="mt-card tk-panel">
            <div className="tk-panelhead">
              <div className="mt-eyebrow">Technicals</div>
              <span className="tk-panelnote">daily · from stored history</span>
            </div>
            <dl className="tk-kv">
              <KvRow label="RSI (14)" tip="14-day Wilder RSI. Above 70 is overbought, below 30 oversold."
                value={tech?.rsi_14 != null ? tech.rsi_14.toFixed(1) : '—'}
                note={tech?.rsi_14 == null ? null : tech.rsi_14 >= 70 ? 'overbought' : tech.rsi_14 <= 30 ? 'oversold' : 'neutral'}
                tone={tech?.rsi_14 == null ? '' : tech.rsi_14 >= 70 ? 'down' : tech.rsi_14 <= 30 ? 'up' : ''} />
              <KvRow label="MACD" tip="Whether the trend line sits above its signal line (bullish) or below it (bearish)."
                value={tech?.macd_cross || '—'} tone={tech?.macd_cross === 'bullish' ? 'up' : tech?.macd_cross === 'bearish' ? 'down' : ''} />
              <KvRow label="vs 50-day avg" tip="Percent the price sits above or below its 50-day average."
                value={fmtPctFraction(tech?.pct_vs_50ma)} tone={toneOf(tech?.pct_vs_50ma)} />
              <KvRow label="vs 200-day avg" tip="Percent the price sits above or below its 200-day average."
                value={tech?.pct_vs_200ma == null && hist.length < 200 ? 'n/a' : fmtPctFraction(tech?.pct_vs_200ma)} tone={toneOf(tech?.pct_vs_200ma)}
                note={tech?.pct_vs_200ma == null && hist.length < 200 ? `needs 200 sessions · has ${hist.length}` : null} />
              <KvRow label="Volume vs 30d avg" tip="The last finished session's volume divided by the average of the 30 sessions before it."
                value={tech?.vol_surge != null ? `${tech.vol_surge.toFixed(2)}×` : '—'}
                note={tech?.vol_surge == null ? null : tech.vol_surge >= 1.5 ? 'heavy' : tech.vol_surge <= 0.7 ? 'quiet' : 'normal'} />
            </dl>
          </article>

          {/* Risk */}
          <article className="mt-card tk-panel">
            <div className="tk-panelhead">
              <div className="mt-eyebrow">Risk</div>
              <span className="tk-panelnote">annualized · trailing</span>
            </div>
            <dl className="tk-kv">
              <KvRow loading={histAll.loading && !hist.length} label={`Beta · ${risk.short ? 'since listing' : '1y'}`} note={beta1y != null ? null : risk.short ? `since ${fmtDateShort(risk.since)} listing · ${risk.sessions} sessions` : null} tip="Sensitivity to the S&P 500: covariance of daily returns vs SPY over variance of SPY, trailing year."
                value={beta1y != null ? beta1y.toFixed(2) : risk.short ? 'n/a' : '—'} />
              <KvRow loading={histAll.loading && !hist.length} label="Realized vol · 30d" tip="Standard deviation of daily log returns over the last 30 sessions, annualized."
                value={risk.vol30 != null ? `${(risk.vol30 * 100).toFixed(1)}%` : '—'} />
              <KvRow loading={histAll.loading && !hist.length} label={`Realized vol · ${risk.short ? 'since listing' : '1y'}`} note={risk.vol1y != null ? null : risk.short ? `since ${fmtDateShort(risk.since)} listing · ${risk.sessions} sessions` : null} tip="Standard deviation of daily log returns over the last 252 sessions, annualized."
                value={risk.vol1y != null ? `${(risk.vol1y * 100).toFixed(1)}%` : risk.short ? 'n/a' : '—'} />
              <KvRow loading={histAll.loading && !hist.length} label={`Max drawdown · ${risk.short ? 'since listing' : '1y'}`} note={risk.mdd1y != null ? null : risk.short ? `since ${fmtDateShort(risk.since)} listing · ${risk.sessions} sessions` : null} tip="Largest peak-to-trough fall in the closing price over the last 252 sessions."
                value={risk.mdd1y != null ? `${(risk.mdd1y * 100).toFixed(1)}%` : risk.short ? 'n/a' : '—'} tone={risk.mdd1y != null ? 'down' : ''} />
              <KvRow loading={histAll.loading && !hist.length} label={`Avg daily move · ${risk.short ? 'since listing' : '1y'}`} note={risk.avgAbs1y != null ? null : risk.short ? `since ${fmtDateShort(risk.since)} listing · ${risk.sessions} sessions` : null} tip="Mean absolute daily return over the last 252 sessions."
                value={risk.avgAbs1y != null ? `${(risk.avgAbs1y * 100).toFixed(2)}%` : risk.short ? 'n/a' : '—'} />
            </dl>
          </article>
          </div>
        </div>
      </div>

      {/* ── Second row: news · company ── */}
      <div className="tk-secondrow">
        {/* "No headlines" only once every news source has answered — while any
            is still loading the panel says it is loading (2026-10-29). */}
        <NewsPanel items={mergedNews} loading={symbolNewsLoading || nameNews.loading}
          failed={liveNews.failed && (nameNews.failed || !newsName)} />
        <CompanyPanel deep={deep} sector={sector} exchange={exchange} sharesOut={sharesOut} />
      </div>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */

function normHeadline(h) {
  return (h || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

/* Merge stored ticker_events news rows with the live Google News feed into a
   single, deduped, newest-first list. Live items are pushed first so their
   (fresher) source attribution wins on a duplicate headline. */
function mergeTickerNews(storedEvents, liveItems, sym, keys) {
  const out = [];
  const seen = new Set();
  const push = (it) => {
    const key = normHeadline(it.headline);
    if (!it.headline || !key || seen.has(key)) return;
    // Only headlines about THIS stock: no option-contract quote pages, no other
    // company that shares the letters (lib/newsRelevance.js, 2026-11-26).
    if (sym && !isAboutTicker(it.headline, sym, keys)) return;
    seen.add(key);
    out.push(it);
  };
  for (const it of (liveItems || [])) {
    push({ ts: it.published || null, headline: it.headline, url: it.url, source: it.source, live: true });
  }
  for (const r of (storedEvents || [])) {
    const p = r.payload || {};
    push({ ts: r.event_ts || null, headline: p.headline, url: p.url, source: p.source, live: false });
  }
  out.sort((a, b) => {
    const ta = a.ts ? Date.parse(a.ts) : 0;
    const tb = b.ts ? Date.parse(b.ts) : 0;
    return (tb || 0) - (ta || 0);
  });
  return out;
}

/* Live per-ticker news. Fetches /api/news-per-ticker on demand (only when the
   News tab is active) — no schedule, fresh on open. Best-effort: any failure
   leaves the stored list intact.
   2026-12-30 (health sweep, LESSONS 9.42): one failed read is not "no news".
   /ticker/LUNR rendered "No recent headlines on file" while the endpoint held
   three LUNR stories — a single non-200 (the Google News relay under load)
   was taken as an empty answer. A failed read is now retried twice, and if
   every attempt fails the panel says the headlines could not be loaded,
   never that there are none. */
function useLiveTickerNews(sym, company, enabled) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled || !sym) { setItems([]); setLoading(false); setFailed(false); return undefined; }
    let cancelled = false;
    setItems([]);
    setFailed(false);
    setLoading(true);
    const params = new URLSearchParams({ ticker: sym });
    if (company) params.set('company', company);
    const url = `/api/news-per-ticker?${params.toString()}`;
    const attempt = (n) => fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .catch((e) => {
        if (cancelled || n >= 2) throw e;
        return new Promise((res) => setTimeout(res, 1200 * (n + 1))).then(() => attempt(n + 1));
      });
    attempt(0)
      .then((d) => { if (!cancelled) setItems(Array.isArray(d && d.items) ? d.items : []); })
      .catch(() => { if (!cancelled) { setItems([]); setFailed(true); } })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [sym, company, enabled]);
  return { items, loading, failed };
}

/* ---------- performance / risk maths (stored daily history) ---------- */

function closeAt(rows, date) {
  // last close on or before `date`
  let best = null;
  for (const r of rows) { if (r.date <= date) best = r.close; else break; }
  return best;
}

/* A return window is a CALENDAR span, measured from the last close on or
   before the same date one week / month / quarter / year earlier (health
   sweep 2026-11-30). Counting sessions put "1 week" back to Thu Nov 19 in
   Thanksgiving week, so on Mon Nov 30 the S&P read +1.7% for the week while
   it had risen 5.6% Friday to Friday. Same rule as stock_facts (Watchlist). */
function perfTable(rows, benchRows) {
  const out = [];
  if (!rows.length) return out;
  const last = rows[rows.length - 1];
  const windows = [['1 week', { days: 7 }], ['1 month', { months: -1 }], ['3 months', { months: -3 }], ['YTD', null], ['1 year', { years: -1 }]];
  for (const [label, span] of windows) {
    let base = null;
    let baseDate = null;
    let rowLabel = label;
    const n = span;
    if (n == null) {
      const y = String(last.date).slice(0, 4);
      const prevYear = rows.filter((r) => r.date < `${y}-01-01`);
      if (prevYear.length) { base = prevYear[prevYear.length - 1]; baseDate = base.date; }
      else if (rows.length > 1) {
        // Listed this year: there is no Dec 31 close, so YTD is the return since
        // the first close, and the row says so (2026-11-11, SPCX printed "—").
        base = rows[0]; baseDate = base.date; rowLabel = `Since listing (${fmtDateShort(base.date)})`;
      }
    } else {
      const target = shiftIso(last.date, span);
      // The stock must have a close on or before the target date; a stock
      // listed inside the window has no such close and the row is skipped
      // for a year (the since-listing row covers it) or left blank otherwise.
      let idx = -1;
      for (let i = rows.length - 1; i >= 0; i -= 1) { if (rows[i].date <= target) { idx = i; break; } }
      if (idx < 0) { if (span.years) continue; } else { base = rows[idx]; baseDate = base.date; }
    }
    const ret = base ? (last.close / base.close) - 1 : null;
    let bench = null;
    if (base && benchRows.length) {
      const b0 = closeAt(benchRows, baseDate);
      const b1 = closeAt(benchRows, last.date);
      if (b0 && b1) bench = (b1 / b0) - 1;
    }
    out.push({ label: rowLabel || label, ret, bench, rel: ret != null && bench != null
      // Taken from the two figures as printed, so the row adds up (LESSONS 9.12).
      ? (Math.round(ret * 1000) - Math.round(bench * 1000)) / 1000 : null });
  }
  return out;
}

function riskStats(rows) {
  const n = rows.length;
  // No rows yet is not a recent listing: "since — listing · 0 sessions" printed
  // while the history loaded (health sweep 2026-11-26).
  if (n < 2) return { vol30: null, vol1y: null, mdd1y: null, avgAbs1y: null, short: n === 1, sessions: n, since: rows[0]?.date };
  const lr = [];
  for (let i = 1; i < n; i += 1) {
    if (rows[i].close > 0 && rows[i - 1].close > 0) lr.push(Math.log(rows[i].close / rows[i - 1].close));
  }
  const sd = (a) => {
    if (a.length < 2) return null;
    const m = a.reduce((x, y) => x + y, 0) / a.length;
    return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1));
  };
  const vol30 = lr.length >= 20 ? sd(lr.slice(-30)) * Math.sqrt(252) : null;
  const yr = lr.slice(-252);
  // Under a year of history the "1y" figures are measured since listing (min 60
  // sessions) and the rows are relabelled; the 120-session floor stays for others.
  const short = n < 253;
  const minN = short ? 60 : 120;
  const vol1y = lr.length >= minN ? sd(yr) * Math.sqrt(252) : null;
  const avgAbs1y = yr.length ? yr.reduce((x, y) => x + Math.abs(y), 0) / yr.length : null;
  let peak = -Infinity; let mdd = 0;
  for (const r of rows.slice(-252)) {
    if (r.close > peak) peak = r.close;
    const dd = (r.close / peak) - 1;
    if (dd < mdd) mdd = dd;
  }
  return { vol30, vol1y, mdd1y: rows.length >= minN ? mdd : null, avgAbs1y: lr.length >= minN ? avgAbs1y : null, short, sessions: n, since: rows[0]?.date };
}

/* The vendor marks a payment with no set schedule as frequency 0. One of those
   is a one-time payment; several on the same stock are an irregular payer
   (Ferrovial, Petrobras), not a run of one-offs. */
function freqLabel(f, dividends) {
  if (f != null && Number(f) === 0 && (dividends || []).filter((d) => Number(d.frequency) === 0 && d.frequency != null).length > 1) return 'irregular';
  const m = { 12: 'monthly', 4: 'quarterly', 2: 'semi-annual', 1: 'annual', 0: 'one-time' };
  return f == null ? '' : (m[Number(f)] || String(f));
}

/* A small stock dividend arrives from the vendor as a split with odd decimals
   ("66.0647-for-65.0647"). Say what the holder received instead. */
function splitLabel(sp) {
  const to = Number(sp.split_to), from = Number(sp.split_from);
  const extra = to / from - 1;
  if (extra > 0 && extra < 0.25) return `${(extra * 100).toFixed(1)}% stock dividend`;
  return `${sp.split_to}-for-${sp.split_from}`;
}

// Every caller passes a fraction shown at one decimal of a percent: a value that
// prints as 0.0% takes neither colour (LESSONS 9.42 rule 4).
function toneOf(v) {
  if (v == null || !Number.isFinite(Number(v))) return '';
  if (Number((Number(v) * 100).toFixed(1)) === 0) return '';
  return v >= 0 ? 'up' : 'down';
}

/* ---------- cockpit pieces ---------- */

function TapeStat({ label, value, sub, loading = false }) {
  // While the page's sources are still loading, a figure that is not in yet
  // is a skeleton, not "—" (which reads as "no such figure").
  const missing = value == null || value === '—';
  return (
    <div className="tk-tapestat">
      <span className="tk-tape-l">{label}</span>
      <b className="num">{loading && missing ? <span className="rd-skel rd-skel--v" /> : value}</b>
      {sub && <span className="tk-tape-s">{sub}</span>}
    </div>
  );
}

function KvRow({ label, value, note, tip, tone = '', loading = false }) {
  return (
    <div className="tk-kvrow">
      <dt>
        {label}
        {tip && <Tip content={tip}><span className="tk-info">ⓘ</span></Tip>}
      </dt>
      <dd>
        <b className={`num ${tone}`}>{loading ? <span className="rd-skel rd-skel--v" /> : value}</b>
        {note && !loading && <span className="tk-kvnote">{note}</span>}
      </dd>
    </div>
  );
}

function NewsPanel({ items, loading, failed }) {
  return (
    <article className="mt-card tk-panel tk-news">
      <div className="tk-panelhead">
        <div className="mt-eyebrow">News{items.length ? ` · ${items.length}` : ''}{loading ? ' · updating…' : ''}</div>
        <span className="tk-panelnote">Google News · newest first</span>
      </div>
      {!items.length ? (
        <div className="tk-empty">{loading ? 'Loading headlines…' : failed ? 'Headlines could not be loaded just now. Reload the page to try again.' : 'No recent headlines on file for this ticker.'}</div>
      ) : (
        <ul className="tk-newslist">
          {items.slice(0, 14).map((r, i) => (
            <li key={`${r.ts}-${i}`} className="tk-newsrow">
              <span className="tk-newshead">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="tk-newslink">{r.headline || '—'}</a>
                ) : (r.headline || '—')}
              </span>
              <span className="tk-newsmeta"><span className="num">{fmtTimeAgo(r.ts)}</span> · {r.source || '—'}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function CompanyPanel({ deep, sector, exchange, sharesOut }) {
  const ref = deep?.ref || null;
  const desc = ref?.description || null;
  const [openDesc, setOpenDesc] = useState(false);
  const longDesc = !!desc && desc.length > 260;
  const city = ref?.address_city || null;
  const state = ref?.address_state || null;
  const hq = city ? `${city}${state ? `, ${state}` : ''}` : null;
  const employees = ref?.total_employees || null;
  const listed = ref?.list_date || null;
  const site = ref?.homepage_url || null;
  const dividends = (deep?.dividends || []).slice(0, 4);
  const splits = (deep?.splits || []).slice(0, 3);
  // The reference feed carries no industry or address for most foreign filers
  // (INFY, ECO). Once it has answered, the row says that, not a bare dash.
  const none = deep?.loading ? '—' : 'not on file';
  return (
    <article className="mt-card tk-panel tk-company">
      <div className="tk-panelhead">
        <div className="mt-eyebrow">Company</div>
        <span className="tk-panelnote">reference data feed</span>
      </div>
      {deep?.loading ? (
        <div aria-busy="true" aria-label="Loading the company profile">
          <span className="rd-skel rd-skel--line" />
          <span className="rd-skel rd-skel--line" />
          <span className="rd-skel rd-skel--line is-short" />
        </div>
      ) : deep?.error && !ref ? (
        <div className="tk-empty">The company profile did not load — refresh to try again.</div>
      ) : desc ? (
        <>
          <p className={`tk-about${longDesc && !openDesc ? ' tk-about--clamp' : ''}`}>{desc}</p>
          {longDesc && (
            <button type="button" className="tk-aboutmore" onClick={() => setOpenDesc((v) => !v)}>
              {openDesc ? 'Less' : 'More'}
            </button>
          )}
        </>
      ) : (
        <div className="tk-empty">No company description on file for this ticker.</div>
      )}
      <dl className="tk-kv tk-kv--2col">
        <KvRow label="Industry"  value={sector || none} />
        {exchange && <KvRow label="Exchange" value={exchange} />}
        <KvRow label="HQ"        value={hq || none} />
        <KvRow label="Employees" value={employees != null ? Number(employees).toLocaleString() : none} />
        <KvRow label="Listed"    value={listed ? `${fmtDateShort(listed)}, ${String(listed).slice(0, 4)}` : none} />
        <KvRow label="Shares out" value={fmtVol(sharesOut)} />
        <KvRow label="Website"   value={site ? <a className="tk-newslink" href={site} target="_blank" rel="noopener noreferrer">{site.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a> : '—'} />
      </dl>
      <div className="tk-corp">
        <div>
          <div className="tk-tape-l">Recent dividends</div>
          {deep?.loading ? <span className="rd-skel rd-skel--line is-short" /> : deep?.error ? <div className="tk-tape-s">—</div> : dividends.length === 0 ? <div className="tk-tape-s">None on file.</div> : (
            <ul className="tk-corplist num">
              {dividends.map((d) => (
                <li key={d.ex_dividend_date}><span>{fmtDateShort(d.ex_dividend_date)}</span><b>{d.cash_amount != null ? `$${Number(d.cash_amount).toFixed(2)}` : '—'}</b><span>{freqLabel(d.frequency, dividends)}</span></li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <div className="tk-tape-l">Splits</div>
          {deep?.loading ? <span className="rd-skel rd-skel--line is-short" /> : deep?.error ? <div className="tk-tape-s">—</div> : splits.length === 0 ? <div className="tk-tape-s">None on file.</div> : (
            <ul className="tk-corplist num">
              {splits.map((sp) => (
                <li key={sp.execution_date}><span>{fmtDateShort(sp.execution_date)}</span><b>{splitLabel(sp)}</b><span /></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

function UnknownTicker({ sym, suggestions, onBack, onPick }) {
  const rows = suggestions?.rows || [];
  const best = rows[0] || null;
  return (
    <div className="home-v12 v13 ticker-v12">
      <div className="wrap">
        <div className="tk-backrow">
          <button type="button" className="mt-btn mt-btn--ghost" onClick={onBack}>
            ← Back
          </button>
        </div>

        <Reveal as="section" className="mt-pagesection">
          <article className="mt-card tk-nfcard">
            <div className="mt-eyebrow">Symbol not found</div>
            <h1 className="tk-symbol tk-nfsym">{sym}</h1>
            <p className="tk-nftext">
              We don&rsquo;t carry a symbol called <b>{sym}</b>. Our reference list covers
              roughly 13,000 US-listed stocks and exchange-traded funds, and this
              one isn&rsquo;t in it &mdash; so there is no price, no history and no company
              profile to show.
              {best && (
                <> Closest match: <b>{best.ticker}</b> &mdash; {String(best.name || '').replace(/\.$/, '')}.</>
              )}
            </p>

            {suggestions?.loading ? (
              <div className="tk-empty">Looking for close matches&hellip;</div>
            ) : rows.length > 0 ? (
              <>
                <div className="mt-eyebrow tk-nfsubhead">Did you mean</div>
                <div className="tk-relatedgrid">
                  {rows.map((r) => (
                    <button
                      key={r.ticker}
                      type="button"
                      className="tk-relcard"
                      onClick={() => onPick(r.ticker)}
                    >
                      <div className="tk-relhead">
                        <span className="lm-tkmain">{r.ticker}</span>
                      </div>
                      <div className="tk-relsub">{r.name || '—'}</div>
                      <div className="tk-relstats num">
                        <span>Mkt cap {fmtMcap(r.market_cap)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="tk-empty">
                No close matches either. Try the search box at the top of the page.
              </div>
            )}

            <div className="tk-emptyfoot">
              Non-US listings and names that have been delisted are outside the
              reference list, so they land here too.
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
