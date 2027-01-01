/* PaperPortfolioPage — Quality Trend, terminal skin.

   2026-12-11 redesign (Joe): a 12-column tile grid, 16px gaps, every tile a
   1px border with the same header bar, tiles in a row one height.
     row 1  key numbers: book value, Day P&L, since start, vs S&P, live max
            drawdown, volatility, beta
     row 2  performance chart (8 cols: book, S&P 500, Nasdaq 100, Dow, on/off
            chips, 1W/1M/3M/YTD/Since start re-indexed to 100, crosshair)
            + returns table (4 cols)
     row 3  holdings table, full width, sorted by Day P&L, totals row
     row 4  contributors and detractors · risk · exposure (tabbed)
     row 5  shock scenarios · backtest
   On a phone the tiles stack: key numbers, chart, returns, holdings, risk,
   contributors, exposure, shock scenarios, backtest. Styling lives in
   src/overhaul/styles/redesign.css (the pp-* block); values in tokens.css.

   ── history ──
   v6 (2026-10-20, Joe: "more of a dashboard/cockpit"). Same data, same
   tokens, same glass; the page is now a pinned four-figure ribbon over three
   columns — performance · style factors and risk budget · the holdings ledger
   with its exception log — at institutional density. New figures (10-day 99%
   VaR, Sharpe in the ribbon, risk share per name, the variance decomposition,
   beta-scaled shock scenarios, factor z-scores vs the 500 largest US stocks)
   come from src/v2/lib/paperRisk.js and the qt_factor_exposure table; every
   one of them is re-derived and checked in
   paper_portfolio/qt/research/risk_cockpit_2026-10-20/.

   v5 (2026-08-17, Joe: 'research a real hedge fund tear sheet'). v4 note: v3 hardcoded a dark terminal panel that ignored the
   site's theme system entirely — wrong in light mode, clashing in dark.
   This version is built ON the home-v12 cream system (cream-system.css):
   every surface and color is a v12 token (--putty, --ink, --gold-deep,
   --up/--down, --hair, --card-r, --sh), so the light/dark/navy toggle
   restyles this page exactly as it restyles Home and Macro.

   The page follows Home's surface HIERARCHY: putty cards throughout, ink
   reserved for exactly ONE card — the command band at the top, same as the
   Engine card on Home. That ink card IS the contrast tile; it doesn't need
   a foreign color scheme to stand out.

   Everything interactive from v3 is kept: 60s live polling with real mark
   timestamps, crosshair+tooltip charts with keyboard access, range pills,
   movers chips, sortable + drag-reorderable holdings with search, meters,
   plain-English Term tooltips. Series identity is never color-alone (end
   labels + legend + tooltip on every chart).

   Deploy stamp 2026-08-17T14:4x: Vercel promoted a stale queued build over
   the v4 commit; this line exists to force a fresh production build.

   Data (read-only, RLS public): qt_target_book, qt_orders, qt_nav_daily, qt_brake_state.
   Backtest constant BT is the validated run, verbatim (LESSONS 8.3). */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useChartWidth from '../../overhaul/lib/useChartWidth';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import retryRead from '../../lib/retryRead';
import DataTable from '../../overhaul/components/DataTable';
import { ALERT_RULES, primaryFactor } from '../lib/paperRisk';
import shortName from '../../overhaul/lib/shortName';
import { useSession } from '../../auth/useSession';
import { NYSE_HOLIDAYS, sessionCloseHM } from '../../lib/freshnessClock';

/* The VALIDATED backtest run's statistics (Feb 2017 – Aug 2026), verbatim
   (LESSONS 8.3). The monthly equity curve that drew the old backtest chart was
   retired with that chart in the 2026-12-11 redesign. */
const BT_STATS = { cagr: '21.2%', vol: '19.1%', sharpe: '0.97', sortino: '1.57', maxdd: '−19.3%', ir: '0.58', worst: '−6.7%' };
const BT_SPX   = { cagr: '15.3%', vol: '15.6%', sharpe: '0.82', sortino: '1.18', maxdd: '−23.9%', worst: '−18.2%' };

// [2026-09-01] SPY_INCEPTION is RETIRED as the benchmark baseline. It froze
// the Aug 17 book's start into a constant, so the moment a NEW account's rows
// became the displayed epoch, every "vs S&P" figure would have been measured
// from the wrong day — the relaunched book would have inherited two weeks of
// benchmark drift on day one. The baseline is now the first S&P close INSIDE
// the displayed epoch (see spx0 where stats are computed), so it re-bases
// itself whenever the account-selection logic switches books. The constant
// remains only as documentation of the old book's baseline.
// Book inception = Mon Aug 17 2026. Benchmark baseline is SPY's LAST CLOSE
// before launch (Fri Aug 15 = 776.34). The since-inception S&P return is
// always measured against THIS fixed price, never nav[0].spy_close — with one
// nav row that self-reference makes S&P read 0.00%, which is what Joe caught.
const SPY_INCEPTION = 776.34;

/* ── Quality Trend is RETIRED (Joe, 2026-08-26) ────────────────────────
   Superseded by paper_portfolio/TACTICAL_BOOK_SPEC.md, which is design-only:
   nothing trades on this book and nothing will. Everything on this page is
   the CLOSED record of the one account that ever held stock — PA3G9FV5AN1G,
   Aug 17 to Aug 25 2026, $1,000,000 -> $935,536.63.

   Why this page published "live · 0.00% since inception · +0.76% vs S&P" on
   2026-08-28: a replacement account was funded to $1,000,000 on 8/26 for a
   relaunch that was then cancelled, and qt-live-sync kept snapshotting it
   every ten minutes. The epoch filter below took the NEWEST account, so an
   account that never held a share became "the book" — and the hardcoded
   Aug-17 inception with its Aug-15 SPY baseline got printed over it,
   publishing an outperformance that never happened. LESSONS 4.53(b) called
   this exact failure five days before it shipped.

   The fix is data-keyed, never date-keyed (4.53 rule 4): the book shown is
   the newest epoch that actually HELD something. An account that never held
   a position is not a book, whatever its account number is. */
const RETIRED_ON = 'August 26, 2026';
// Emphasis colour inside the retired notice — the live-cash sentence must not
// read as body text; it is the first thing a confused reader needs.
// 2026-09-01: this was the literal '#14161a'. Hardcoded near-black, inline, and
// theme-blind, so in dark mode the single most important sentence on the page
// rendered black on a black ground — invisible. It is a token now, and it must
// stay one: a colour literal in a themed app is a bug with a delay on it.
const CREAM_INK = 'var(--v13-ink)';

/* ── v12 tokens (cream-system.css) — the theme toggle swaps these ─────── */
const CARD   = 'var(--putty)';
const CARD2  = 'var(--bg2)';
const EDGE   = 'var(--hair)';
const HAIR   = 'var(--hair)';
const INK    = 'var(--ink)';
const INK2   = 'var(--ink-soft)';
const INK3   = 'var(--mut)';
const GOLD   = 'var(--gold-deep)';   // strategy series — gold in both themes
const BLUE   = 'var(--ink-soft)';    // benchmark series — slate/warm-gray
const GOOD   = 'var(--up)';
const GOODBR = 'var(--up)';
const BADBR  = 'var(--down)';
const WARN   = 'var(--gold-deep)';
const INKCARD = 'var(--card-ink)';   // the ONE ink card (command band)
const CREAM  = 'var(--cream-text)';

/* "HF Sinclair Corporation" → "HF Sinclair". One rule for every surface that
   names a company (LESSONS 9.42 rule 3): the shared helper, which also drops
   "S.A.B. de C.V." and sets an all-capitals registered name in title case. */
const fmtUsd = (v, dp = 0) =>
  v == null ? '—' : `${Number(v) < 0 ? '−' : ''}$${Math.abs(Number(v)).toLocaleString('en-US', { maximumFractionDigits: dp, minimumFractionDigits: dp })}`;
const fmtSignedUsd = (v) =>
  v == null ? '—' : `${v >= 0 ? '+' : '−'}$${Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const fmtPct = (v, dp = 1) =>
  (v == null || !Number.isFinite(Number(v))) ? '—' : `${v > 0 ? '+' : ''}${(Number(v) * 100).toFixed(dp)}%`;
const fmtPctPlain = (v, dp = 1) =>
  (v == null || !Number.isFinite(Number(v))) ? '—' : `${(Number(v) * 100).toFixed(dp)}%`;
const fmtDate = (d) => d ? new Date(`${String(d).slice(0, 10)}T12:00:00`)
  .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
const fmtTimeET = (iso) => iso ? new Date(iso).toLocaleTimeString('en-US',
  { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }) + ' ET' : '';
/* The ET CALENDAR DAY of an instant. The page's own header already knows which
   session it is ("Friday, August 21 · Market pre-open"); before this existed the
   stat tiles did not, so between the 4pm close and the next session's first mark
   — ~17.7h every weekday and the whole weekend — the tile rendered the PREVIOUS
   session's move under the word "today". LESSONS 4.43 (a stale % is a lie the
   moment it renders without its session) and 4.41 rule 6 (one clock, one
   reader). en-CA gives YYYY-MM-DD, which is directly comparable. */
const etDay = (d) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const fmtDayET = (iso) => iso ? new Date(iso).toLocaleDateString('en-US',
  { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric' }) : '';
const upDown = (v) => (v == null ? INK : v >= 0 ? GOODBR : BADBR);

/* ── plain-English explanations (tooltips + the visible legend) ───────── */
const TIPS = {
  rank: 'Position in the strategy’s ranking at the last monthly scoring. 1 = highest-scoring name in the book.',
  weight: 'This position’s share of the whole portfolio today. Every name targets 5% — one twentieth — at each monthly rebalance, then drifts with its price.',
  value: 'What the position is worth at the latest mark.',
  cost: 'Average price actually paid at the broker, from the official fill records.',
  held: 'The day the book first held this name in its current run, from the daily position records. A name sold out and bought back later starts a new run. A gold date = bought on the day of the latest mark.',
  days: 'Calendar days from the Held since date to the date of the latest mark shown on the page.',
  last: 'The price the position is marked at: the live price during market hours (synced every 10 minutes), the official close after the bell. The tile header says which.',
  pnl: 'Profit or loss since purchase — dollars, and percent of what was paid. The total row is the whole book since it started: the stocks held now plus the gains already banked on stocks sold at rebalances.',
  trend1y: 'How much the stock rose over the past 12 months, skipping the most recent month (recent-month moves tend to reverse). The strategy buys established winners.',
  profitability: 'Gross profit divided by total assets, from the company’s latest SEC filing — how much profit the business earns on everything it owns. Above ~0.35 is strong; 1.0+ is exceptional.',
  buybacks: 'How much the share count shrank over the past year. Positive = the company bought back its own stock; negative = it diluted holders.',
  insider: 'Score for recent open-market purchases by the company’s own executives and board members, weighted by size relative to what they already owned — a doubled stake is conviction, a 2% top-up is noise. A dot means none.',
  sharpe: 'Return earned per unit of risk taken, above what cash pays. Rule of thumb: 0.5 is decent, 1.0 is very good.',
  sortino: 'Like Sharpe, but only counts DOWNSIDE swings as risk — upside volatility isn’t penalized.',
  vol: 'How much returns swing, annualized. The S&P 500 runs ~15–16% in a normal year.',
  maxdd: 'The worst peak-to-trough decline — the most an investor who bought the top would have been down.',
  beta: 'How much the book moves when the market moves. 1.0 = with the market; 0.5 = half as much.',
  te: 'How differently the book behaves from the S&P 500, annualized. Higher = more independent of the index.',
  ir: 'Excess return over the S&P 500 per unit of that difference — the benchmark-relative Sharpe.',
  ddpeak: 'How far the account sits below its own all-time high right now. 0% = at the high.',
  medvol: 'The middle holding’s price volatility at selection. The strategy caps this at 70% per name.',
  worst: 'The single worst calendar year in the period.',
  gross: 'Total market exposure as a share of equity. This book is long-only with no leverage, so gross and net are the same number.',
  contrib: 'How much this position moved the WHOLE portfolio, in basis points of equity (1bp = 0.01%). A 5% position up 4% contributes ~20bp.',
  dtl: 'Days to exit the position trading 20% of the stock’s average daily dollar volume — the standard liquidity yardstick. Under 0.1 = can be sold in minutes.',
  mcap: 'Total market value of the company’s shares. Mega ≥ $200B · Large $10–200B · Mid $2–10B · Small < $2B.',
  sector: 'GICS sector (top line) and GICS industry — the 74-industry level below sector — for each holding.',
};


/* ── bilingual tooltips: one plain-English line, one formula line ────────
   Joe, 2026-10-20: every risk metric carries both. Term renders them as two
   lines; the holdings table's headers get the same text flattened to a
   string (its tooltip is an instant CSS one — LESSONS 7.13). */
const SHOCK_NOTE = 'Each episode is the S&P 500 fund’s actual peak-to-trough fall, scaled by the book’s beta. "With brake" replays the book’s crash brake through the episode day by day, cash earning nothing — a projection of the rule, not a backtest of today’s names.';
const SHOCK_NA = '* n/a: the brake reads bond-market stress (the MOVE index), and that history begins in November 2002, so this episode cannot be replayed with the brake.';
const RISK_TIPS = {
  var: 'The most the book would be expected to lose over the next ten trading days on a bad-but-not-extreme stretch — a loss this size or worse should happen about one ten-day period in a hundred. Based on how this book’s own holdings moved over the past year. Formulas are on the Methodology page.',
  sharpe: 'Return earned per unit of risk taken, above what cash pays. Rule of thumb: 0.5 is decent, 1.0 is very good. Prints after 60 trading days — a ratio from a few days is noise.',
  momentum: 'Whether the book owns stocks that have been rising faster than the market over the past year. Above zero: more momentum than the 500 largest US stocks; below zero: less.',
  quality: 'Whether the book’s companies earn more profit on their assets than the 500 largest US stocks do. Above zero: more profitable than the index.',
  buybacks: 'Whether the book’s companies are shrinking their share count (buying back stock) more than the 500 largest US stocks are. Below zero: they are issuing more shares than the index does.',
  size: 'Whether the book’s companies are bigger or smaller than the index’s. Below zero: smaller companies than the 500 largest US stocks, which are dominated by giants.',
  value: 'Whether the book pays less per dollar of company sales than the index does. Above zero: cheaper on sales than the 500 largest US stocks.',
  market: 'The share of the book’s day-to-day swings that come from the whole stock market moving up and down. 50% means half of the book’s volatility is simply the market.',
  style: 'The share of the book’s swings that come from its deliberate tilts — owning momentum, quality, buyback, smaller or cheaper stocks — rather than the market as a whole.',
  specific: 'The share of the book’s swings that come from company-specific news — earnings, deals, drug trials — that neither the market nor the style tilts explain. Pure stock-picking risk. The three shares add up to 100%.',
  mctr: 'How much of the whole book’s day-to-day swings come from this one stock. The twenty shares add up to 100%. A stock whose share of risk is double its share of the money (for example 10% of the risk on 5% of the money) is flagged in amber — it moves the book more than its size suggests.',
  factor: 'The style this stock brings to the book most strongly — momentum, quality, buybacks, small size or value — compared with the 500 largest US stocks. “None dominant” means it does not stand out on any of them.',
  stress: 'What the book would be expected to lose if that past crash repeated in full, assuming the book keeps moving about as much as the market as it has over the past year. "No brake" ignores the book\u2019s crash brake; "with brake" replays it day by day through the episode — out of the market when bond-market stress ran above its 95th percentile for two closes, back in below the 80th. A projection, not a forecast.',
  vixshock: 'What the book would be expected to lose if the VIX — the market’s fear gauge — jumped to 40 in a single day from where it is now. Based on how the S&P 500 has reacted to VIX moves since 2006.',
};
const flatTip = (t) => t;
function BiTip({ tip }) { return <>{tip}</>; }

const FACTOR_FUNDS = { momentum: 'MTUM', quality: 'QUAL', buybacks: 'PKW', size: 'IWM', value: 'VLUE' };
const FACTOR_ORDER = ['momentum', 'quality', 'buybacks', 'size', 'value'];
const FACTOR_NAMES = {
  momentum: 'Momentum (12M)', quality: 'Quality', buybacks: 'Buybacks', size: 'Size', value: 'Value',
};

/* ── the risk cockpit's data: ONE stored row + the factor z-scores ─────────
   Nothing is computed here. paper_portfolio/qt/risk.py computes every risk
   figure once after each close (QT-EOD-DAILY) and stores it in qt_risk_daily;
   the factor z-scores are written at each monthly scoring. The page reads the
   newest row and renders it. A missing row renders dashes and says so in
   plain words — never an error string (LESSONS 4.9, 9.28). */
function useRiskCockpit({ latestNav, rebalDate }) {
  const [state, setState] = useState({ status: 'loading' });
  const key = `${latestNav?.d || ''}|${latestNav?.account_number || ''}|${rebalDate || ''}`;
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const acct = latestNav?.account_number;
        const [rr, fx] = await Promise.all([
          supabase.from('qt_risk_daily').select('*').order('d', { ascending: false }).limit(1)
            .then((q) => q)
            .then((q) => (acct && q.data?.[0] && q.data[0].account_number !== acct
              ? supabase.from('qt_risk_daily').select('*').eq('account_number', acct).order('d', { ascending: false }).limit(1)
              : q)),
          rebalDate
            ? supabase.from('qt_factor_exposure').select('symbol,factor,z,bench_z,base_n').eq('rebalance_date', rebalDate)
            : { data: [] },
        ]);
        if (dead) return;
        if (rr.error) throw rr.error;
        const row = rr.data?.[0] || null;
        const out = { status: 'ok', row, asOf: row?.as_of || null };
        if (row && row.n_sessions >= 250) {
          const d = row.detail || {};
          out.risk = {
            vol: row.vol, var1: row.var1, var10: row.var10, var1Normal: row.var1_norm,
            riskShare: d.risk_share || {}, mctr: d.mctr || {}, weights: d.weights || {},
          };
          out.decomp = { beta: row.beta, market: row.market, style: row.style, specific: row.specific, r2Market: row.r2_market, loadings: d.loadings || {} };
          out.shocks = d.shocks || null;
          out.vix = d.vix || null;
          out.alerts = d.alerts || [];
          out.missing = d.excluded || [];
        } else if (row) {
          out.have = row.n_sessions;
          out.alerts = (row.detail && row.detail.alerts) || [];
        }
        const byName = {}; const bench = {}; const baseN = {};
        (fx.data || []).forEach((r) => {
          (byName[r.symbol] = byName[r.symbol] || {})[r.factor] = r.z;
          bench[r.factor] = r.bench_z; baseN[r.factor] = r.base_n;
        });
        const weights = (out.risk && out.risk.weights) || {};
        const loading = {};
        FACTOR_ORDER.forEach((f) => {
          let num = 0, den = 0;
          Object.keys(byName).forEach((sym) => {
            const z = byName[sym][f]; const w = weights[sym] ?? (1 / Math.max(Object.keys(byName).length, 1));
            if (z != null) { num += w * z; den += w; }
          });
          loading[f] = den > 0 ? { book: num / den, bench: bench[f] ?? null, active: bench[f] != null ? num / den - bench[f] : null, baseN: baseN[f] } : null;
        });
        out.factorZ = byName; out.factorLoading = loading;
        setState(out);
      } catch (ex) {
        if (!dead) setState({ status: 'error' });
      }
    })();
    return () => { dead = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}


function Term({ children, tip, placement = 'top', alignRight = false, labelOpacity = 1, wide = false }) {
  const [open, setOpen] = useState(false);
  const pos = placement === 'bottom' ? { top: '145%' } : { bottom: '135%' };
  const side = alignRight ? { right: 0 } : { left: 0 };
  return (
    <span tabIndex={0} style={{ position: 'relative', cursor: 'help', outline: 'none' }}
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      <span className="term-u" style={{ borderBottom: `1px dotted ${INK3}`, opacity: labelOpacity }}>{children}</span>
      {open && (
        <span style={{
          position: 'absolute', ...pos, ...side, zIndex: 40, background: 'var(--mt-tip-bg)',
          border: '1px solid var(--mt-tip-line)', borderRadius: 'var(--r-10)', padding: 'var(--sp-9) var(--sp-12)',
          width: wide ? 300 : 250, whiteSpace: 'normal', boxShadow: 'var(--sh)',
          fontSize: 'var(--v13-t2)', lineHeight: 1.5, fontWeight: 'var(--fw-400)', letterSpacing: 0,
          textTransform: 'none', color: INK, textAlign: 'left',
        }}>{typeof tip === 'string' ? tip : tip}</span>
      )}
    </span>
  );
}


/* ── the performance chart (2026-12-11 redesign, Joe) ─────────────────────
   "PERF · Indexed to 100": the book and three indices — S&P 500,
   Nasdaq 100, Dow, each measured on its fund (SPY, QQQ, DIA) — each with an
   on/off chip. The timeframe buttons (1W, 1M, 3M, YTD, Since start) pick a
   window and every visible line is re-indexed to 100 at that window's first
   close, so the lines always start together. Hover (or arrow keys) moves a
   crosshair that reads out the date and each line's value. One SVG unit = one
   CSS pixel (LESSONS 9.20); the lines draw themselves left to right whenever
   the window changes, and the end tags fade in after. */
const RANGES = [
  { id: '1w', label: '1W' }, { id: '1m', label: '1M' }, { id: '3m', label: '3M' },
  { id: 'ytd', label: 'YTD' }, { id: 'since', label: 'Since start' },
];
/* The index of the close a window starts from: the last close on or before
   the date that far back (1W = seven calendar days before the latest close),
   the last close of the prior year for YTD, the first point for Since start. */
function windowStart(dates, range) {
  const n = dates.length;
  if (n < 2 || range === 'since') return 0;
  const last = dates[n - 1];
  let cut;
  if (range === 'ytd') {
    cut = `${Number(last.slice(0, 4)) - 1}-12-31`;
  } else {
    const d = new Date(`${last}T12:00:00Z`);
    if (range === '1w') d.setUTCDate(d.getUTCDate() - 7);
    else {
      // 2027-01-01 (health sweep, LESSONS 9.45): setUTCMonth on Dec 31 made
      // "Nov 31", which JavaScript rolls to Dec 1, so 1M ran from Dec 1 and
      // read +6.15% beside a December bar of +6.6% (and the S&P row -1.80%
      // against the stock pages' -1.1%). One month before a month-end is the
      // same day or the last day of the earlier month, never a later date.
      const day = d.getUTCDate();
      d.setUTCDate(1);
      d.setUTCMonth(d.getUTCMonth() - (range === '1m' ? 1 : 3));
      const dim = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
      d.setUTCDate(Math.min(day, dim));
    }
    cut = d.toISOString().slice(0, 10);
  }
  let k = 0;
  for (let i = 0; i < n; i++) if (dates[i] <= cut) k = i;
  return Math.min(k, n - 2);
}

function PerfChart({ curve, range, on, height }) {
  const [hov, setHov] = useState(null);
  const [wrapRef, W] = useChartWidth(800);
  const k0 = windowStart(curve.dates, range);
  const dates = curve.dates.slice(k0);
  const series = curve.series.filter((s) => on[s.id]).map((s) => {
    const b = s.values[k0];
    return { ...s, vals: s.values.slice(k0).map((v) => (v != null && b ? (v / b) * 100 : null)) };
  });
  const n = dates.length;
  const H = height, padL = 8, padR = 60, padT = 12, padB = 24;
  const all = series.flatMap((s) => s.vals).filter((v) => v != null);
  if (!all.length || n < 2) return <div className="tm-empty">Pick at least one line to show.</div>;
  let lo = Math.min(...all, 100), hi = Math.max(...all, 100);
  const padY = Math.max((hi - lo) * 0.08, 0.2); lo -= padY; hi += padY;
  const x = (i) => padL + (i / (n - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const path = (vals) => vals.map((v, i) => (v == null ? '' : `${i && vals[i - 1] != null ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`)).join('');
  const step = (hi - lo) / 4;
  const grid = [1, 2, 3].map((g) => lo + g * step);
  const fmtD = (d, withYear) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(withYear ? { year: 'numeric' } : {}) });
  const xTicks = n > 2 ? [0, Math.floor((n - 1) / 2), n - 1] : [0, n - 1];
  const idxFromEvent = (e) => {
    const el = wrapRef.current; if (!el) return null;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    return Math.max(0, Math.min(n - 1, Math.round(((px - padL) / (W - padL - padR)) * (n - 1))));
  };
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') { setHov((h) => Math.max(0, (h ?? n - 1) - 1)); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setHov((h) => Math.min(n - 1, (h ?? 0) + 1)); e.preventDefault(); }
    if (e.key === 'Escape') setHov(null);
  };
  const tipLeftPct = hov != null ? (x(hov) / W) * 100 : 0;
  const flip = tipLeftPct > 55;
  const tags = series.map((s) => ({ s, v: s.vals[n - 1] })).filter((t) => t.v != null)
    .map((t) => ({ ...t, cy: y(t.v) })).sort((a, b) => a.cy - b.cy);
  for (let i = 1; i < tags.length; i++) if (tags[i].cy - tags[i - 1].cy < 18) tags[i].cy = tags[i - 1].cy + 18;
  return (
    <div ref={wrapRef} className="tm-chart pp-chart" tabIndex={0} role="application"
      aria-label="Performance chart — arrow keys move the readout"
      onKeyDown={onKey} onPointerMove={(e) => setHov(idxFromEvent(e))}
      onPointerLeave={() => setHov(null)} onBlur={() => setHov(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="performance chart, indexed to 100">
        {grid.map((gv) => (
          <g key={gv}>
            <line className="tm-chart-grid" x1={padL} x2={W - padR} y1={y(gv)} y2={y(gv)} />
            {tags.every((tg) => Math.abs(y(gv) - tg.cy) > 14) ? <text className="tm-chart-lbl" x={W - padR + 6} y={y(gv) + 4}>{gv.toFixed(1)}</text> : null}
          </g>
        ))}
        <line className="pp-chart-base" x1={padL} x2={W - padR} y1={y(100)} y2={y(100)} />
        {xTicks.map((i) => (
          <text key={i} className="tm-chart-lbl" x={x(i)} y={H - 6}
            textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>{fmtD(dates[i]).toUpperCase()}</text>
        ))}
        {series.map((s) => (
          <path key={`${s.id}-${range}`} className="tm-chart-line tm-draw" d={path(s.vals)} fill="none" stroke={s.color}
            strokeWidth={s.id === 'paper' ? 2.25 : 1.5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} />
        ))}
        {tags.map((tg) => (
          <g key={`${tg.s.id}-${range}-tag`} className="tm-pop">
            <rect x={W - padR + 4} y={tg.cy - 9} width={padR - 6} height={18} fill={tg.s.color} />
            <text className="tm-chart-tag" x={W - padR + 4 + (padR - 6) / 2} y={tg.cy + 4} textAnchor="middle" fill="var(--tm-page)">{tg.v.toFixed(1)}</text>
          </g>
        ))}
        {hov != null && (
          <g>
            <line x1={x(hov)} x2={x(hov)} y1={padT} y2={H - padB} className="tm-chart-cross" />
            {series.map((s) => (s.vals[hov] == null ? null
              : <circle key={`${s.id}-dot`} cx={x(hov)} cy={y(s.vals[hov])} r="4" fill={s.color} className="tm-chart-hovdot" />))}
          </g>
        )}
      </svg>
      {hov != null && (
        <div className="tm-chart-tip" style={{ left: flip ? undefined : `calc(${tipLeftPct}% + var(--sp-12))`, right: flip ? `calc(${100 - tipLeftPct}% + var(--sp-12))` : undefined }}>
          <div className="tm-chart-tip-d">{fmtD(dates[hov], true)}</div>
          {series.map((s) => (
            <div key={s.id} className="tm-chart-tip-r"><span className="tm-chart-sw" style={{ background: s.color }} /><b>{s.vals[hov] == null ? '—' : s.vals[hov].toFixed(1)}</b><span>{s.name}</span></div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── 1-yr return in the holdings table ─────────────────────────────────
   Each holding's last close on or before the same date a year before the date
   of the prices shown, read from prices_eod once per set of names (not on the
   60-second poll).
   One small query per stock: a single query across all twenty names sorted by
   date runs past the database's statement timeout. */

/* useHoldingMarks — the signed-in user's own one-letter mark per stock
   (P, R or TBD) from holding_marks (owner-only RLS). Signed out, or with no
   marks saved, it returns null and the column is not drawn. A stock with no
   mark reads TBD. Clicking a mark cycles P → R → TBD and saves it. */
const MARK_CYCLE = { P: 'R', R: 'TBD', TBD: 'P' };
function useHoldingMarks() {
  const { user } = useSession();
  const userId = user?.id || null;
  const [marks, setMarks] = useState(null);
  useEffect(() => {
    if (!userId) { setMarks(null); return undefined; }
    let live = true;
    supabase.from('holding_marks').select('symbol,mark').then(({ data, error }) => {
      if (!live) return;
      if (error || !data || !data.length) { setMarks(null); return; }
      setMarks(Object.fromEntries(data.map((r) => [r.symbol, r.mark])));
    });
    return () => { live = false; };
  }, [userId]);
  const cycle = useCallback((symbol) => {
    if (!userId) return;
    setMarks((prev) => {
      const next = MARK_CYCLE[(prev && prev[symbol]) || 'TBD'];
      supabase.from('holding_marks')
        .upsert({ user_id: userId, symbol, mark: next, updated_at: new Date().toISOString() })
        .then(() => {});
      return { ...(prev || {}), [symbol]: next };
    });
  }, [userId]);
  return { holdMarks: marks, cycleMark: cycle };
}

function useYearAgoCloses(symbols, priceDate) {
  // 2026-12-23 (health sweep): the base was "the first close on or after today
  // minus 365 days". Read before the open, the prices are the PRIOR session's
  // close, so the base sat a session late: Apple read +25.4% here and +26.0%
  // on its own stock page for the same close. Now the same rule as the stock
  // page and the Watchlist: the last close on or before the same calendar date
  // one year before the date of the prices shown.
  const key = [...symbols].sort().join(',');
  const anchor = priceDate || new Date().toISOString().slice(0, 10);
  const [closes, setCloses] = useState({});
  useEffect(() => {
    if (!key) return undefined;
    let dead = false;
    const [y, m, d] = anchor.split('-').map(Number);
    const target = new Date(Date.UTC(y - 1, m - 1, d));
    if (target.getUTCMonth() !== m - 1) target.setUTCDate(0); // Feb 29 -> Feb 28
    const until = target.toISOString().slice(0, 10);
    const since = new Date(target.getTime() - 10 * 86_400_000).toISOString().slice(0, 10);
    const syms = key.split(',');
    // One request for every name (was one per name — twenty round trips):
    // the last close on or before the target date, within ten days of it.
    supabase.from('prices_eod').select('ticker,trade_date,close')
      .in('ticker', syms).gte('trade_date', since).lte('trade_date', until).order('trade_date')
      .then((q) => {
        const last = {};
        (q.data || []).forEach((r) => { const v = Number(r.close); if (Number.isFinite(v) && v > 0) last[r.ticker] = v; });
        if (!dead) setCloses(Object.fromEntries(syms.map((s) => [s, last[s] ?? null])));
      }, () => { if (!dead) setCloses(Object.fromEntries(syms.map((s) => [s, null]))); });
    return () => { dead = true; };
  }, [key, anchor]);
  return closes;
}

/* ── live stats from qt_nav_daily ─────────────────────────────────────────
   `nav` here is the HELD window — rows from the first day the account owned
   stock. `spyBase` is the S&P close from the session BEFORE that first day,
   read off the same epoch's earlier (cash) rows. Day-one returns for book and
   benchmark are then measured over the same interval: the book from its $1M
   start, the S&P from its prior close — never from a same-day quote, which
   made the S&P read 0.00% on day one (Joe caught it, Aug 2026). */
function liveStats(nav, spyBase = null) {
  if (!nav || nav.length < 1) return null;
  const eq = nav.map((r) => Number(r.equity));
  const spx = nav.map((r) => (r.spy_close == null ? null : Number(r.spy_close)));
  const ret = [], sret = [];
  for (let i = 1; i < eq.length; i++) {
    ret.push(eq[i] / eq[i - 1] - 1);
    sret.push(spx[i] != null && spx[i - 1] != null ? spx[i] / spx[i - 1] - 1 : null);
  }
  const n = ret.length;
  let peak = 1_000_000, mdd = 0;
  eq.forEach((v) => { peak = Math.max(peak, v); mdd = Math.min(mdd, v / peak - 1); });
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / Math.max(a.length - 1, 1)); };
  const last = eq[eq.length - 1];
  // S&P since inception. Baseline priority: the pre-launch close handed in as
  // `spyBase`; failing that, the first close inside the window (needs >= 2
  // points so a single row cannot benchmark against itself).
  const spxNz = spx.filter((v) => v != null);
  const lastSpy = spxNz.length ? spxNz[spxNz.length - 1] : null;
  const spx0 = spyBase ?? (spxNz.length >= 2 ? spxNz[0] : null);
  const out = {
    n,
    since: last / 1_000_000 - 1,
    spxSince: lastSpy != null && spx0 != null ? lastSpy / spx0 - 1 : null,
    bestDay: n >= 2 ? Math.max(...ret) : null,
    worstDay: n >= 2 ? Math.min(...ret) : null,
    pctUp: n >= 2 ? ret.filter((r) => r > 0).length / n : null,
    ddFromPeak: last / peak - 1,
    maxdd: mdd,
    vol: null, beta: null, te: null, sharpe: null, ir: null,
  };
  if (n >= 20) {
    out.vol = sd(ret) * Math.sqrt(252);
    const pairs = ret.map((r, i) => [r, sret[i]]).filter(([, s]) => s != null);
    if (pairs.length >= 20) {
      const a = pairs.map((p) => p[0]), b = pairs.map((p) => p[1]);
      const ma = mean(a), mb = mean(b);
      const cov = a.reduce((s, v, i) => s + (v - ma) * (b[i] - mb), 0) / (a.length - 1);
      const vb = sd(b) ** 2;
      out.beta = vb > 0 ? cov / vb : null;
      out.te = sd(a.map((v, i) => v - b[i])) * Math.sqrt(252);
      // Information ratio: annualized excess return over the S&P 500 per unit
      // of tracking error — the benchmark-relative Sharpe (TIPS.ir).
      out.ir = out.te > 0 ? (mean(a.map((v, i) => v - b[i])) * 252) / out.te : null;
    }
  }
  if (n >= 60) {
    const rf = 0.04 / 252;
    out.sharpe = (mean(ret) - rf) / sd(ret) * Math.sqrt(252);
  }
  return out;
}

/* ── the returns table and the chart's lines (2026-12-11 redesign) ─────────
   Four rows — the book and three indices, each index measured on its fund's
   official daily close (S&P 500 = SPY, Nasdaq 100 = QQQ, Dow = DIA) — across
   Day, 1W, 1M and Since start. Every row is one series, "what $1,000,000 is
   worth": the account's equity for the book; for an index, $1,000,000 put
   into its fund at the close before the book's first day. The chart draws the
   same series, so a line's end and its row agree.

     1W, 1M     worth now ÷ worth at the window's first close (the last close
                on or before seven days / one month before the latest) − 1
     Since      worth now ÷ $1,000,000 − 1
     Day        BOOK: the broker's day P&L summed over the positions — each
                position's change since the prior official close — over the
                book's value at that close (equity − the day P&L). The same
                sum is the Day P&L total under the holdings table and the Day
                P&L key number, so the three cannot disagree. A position
                without a day figure falls back to the change in equity since
                the previous mark.
                INDEX: the latest close (or, before the day's official close
                is loaded, the latest snapshot price) over the prior official
                close — the same day change the market tape shows.
   A row whose latest mark is missing renders dashes, never a stale figure. */
const START_CAPITAL = 1_000_000;
const PERF_ROWS = [
  { id: 'paper', label: 'Book' },
  { id: 'spx', label: 'S&P 500', col: 'spy_close' },
  { id: 'ndx', label: 'Nasdaq 100', col: 'qqq_close' },
  { id: 'dji', label: 'Dow', col: 'dia_close' },
];
const LINE_COLOR = { paper: 'var(--tm-amber)', spx: 'var(--tm-line-spx)', ndx: 'var(--tm-line-ndx)', dji: 'var(--tm-line-dji)' };
function perfTable(nav, heldIdx) {
  if (!nav || !nav.length) return null;
  const num = (v) => (v == null || !Number.isFinite(Number(v)) || Number(v) <= 0 ? null : Number(v));
  // The curve starts one row before the first held day — the last cash row,
  // the close the book started from — so "Since start" is the chart's first
  // point. With no cash row the first held day starts the curve.
  const i0 = heldIdx > 0 ? heldIdx - 1 : 0;
  const rows = nav.slice(i0);
  const n = rows.length;
  const dates = rows.map((r) => String(r.d).slice(0, 10));
  const series = PERF_ROWS.map((def) => {
    let values;
    if (!def.col) {
      values = rows.map((r, i) => (i === 0 && heldIdx > 0 ? START_CAPITAL : num(r.equity)));
    } else {
      const base = rows.map((r) => num(r[def.col])).find((v) => v != null) ?? null;
      let last = null;
      values = rows.map((r) => {
        const v = num(r[def.col]);
        if (v != null) last = v;
        return base != null && last != null ? START_CAPITAL * (last / base) : null;
      });
    }
    return { ...def, name: def.label, color: LINE_COLOR[def.id], values };
  });
  const latest = nav[nav.length - 1];
  const prevRow = nav.length >= 2 ? nav[nav.length - 2] : null;
  const pos = (latest.positions || []).filter((p) => Number(p.qty) > 0);
  const posDay = pos.length && pos.every((p) => Number.isFinite(Number(p.upl_day)))
    ? pos.reduce((t, p) => t + Number(p.upl_day), 0) : null;
  const ret = (vals, k) => (vals[n - 1] != null && vals[k] != null ? vals[n - 1] / vals[k] - 1 : null);
  const out = series.map((s) => {
    let day = { usd: null, pct: null };
    if (s.id === 'paper') {
      const eq = num(latest.equity);
      if (posDay != null && eq != null) day = { usd: posDay, pct: posDay / (eq - posDay) };
      else if (eq != null && prevRow && num(prevRow.equity) != null) day = { usd: eq - Number(prevRow.equity), pct: eq / Number(prevRow.equity) - 1 };
    } else if (prevRow) {
      const a = num(latest[s.col]) ?? num(latest[s.col.replace('_close', '_snap')]);
      const b = num(prevRow[s.col]);
      if (a != null && b != null) day = { usd: START_CAPITAL * (a / b - 1), pct: a / b - 1 };
    }
    const cell = (k) => ({ pct: n >= 2 ? ret(s.values, k) : null });
    return {
      ...s, day,
      w1: cell(windowStart(dates, '1w')),
      m1: cell(windowStart(dates, '1m')),
      since: { usd: s.values[n - 1] != null ? s.values[n - 1] - START_CAPITAL : null, pct: s.values[n - 1] != null ? s.values[n - 1] / START_CAPITAL - 1 : null },
    };
  });
  return { rows: out, curve: { dates, series } };
}

/* Shares printed to one decimal that add to the total printed beside them
   (LESSONS 9.12): each is rounded down and the leftover tenths go to the largest
   remainders. 2026-12-16: the risk sources read 29.6 + 63.9 + 6.6 = 100.1% and
   the sectors 99.2% under "Invested 99.3%". More than one tenth a row apart is a
   real difference, not rounding, and is left to show. */
function tieOut(values, total) {
  const t = values.map((v) => Number(v) * 1000);
  if (total == null || t.some((v) => !Number.isFinite(v))) return values;
  const floor = t.map(Math.floor);
  const left = Math.round(Number(total) * 1000) - floor.reduce((a, b) => a + b, 0);
  if (left < 0 || left > t.length) return values;
  const order = t.map((v, i) => [v - floor[i], i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; k < left; k += 1) floor[order[k][1]] += 1;
  return floor.map((v) => v / 1000);
}

export default function PaperPortfolioPage({ onOpenTicker }) {
  const [book, setBook] = useState(null);
  const [orders, setOrders] = useState({});
  const [nav, setNav] = useState(null);
  const [err, setErr] = useState(null);
  const [query, setQuery] = useState('');
  const [btRange, setBtRange] = useState('All');
  const [brake, setBrake] = useState(null);   // latest qt_brake_state row: {d, composite, stress_on}

  const loadOnce = useCallback(async () => {
    // The account history and the brake do not depend on the rebalance date,
    // so they are asked for at once rather than after it (2026-12-21 weekly
    // check: the page took about four seconds to fill in).
    const navP = supabase.from('qt_nav_daily').select('d,equity,cash,long_mv,n_positions,spy_close,qqq_close,dia_close,positions,created_at,account_number').order('d');
    const brakeP = supabase.from('qt_brake_state').select('d,composite,stress_on,action').order('d', { ascending: false }).limit(1);
    const { data: latest, error: e1 } = await supabase
      .from('qt_target_book').select('rebalance_date')
      .order('rebalance_date', { ascending: false }).limit(1);
    if (e1) throw e1;
    const rd = latest?.[0]?.rebalance_date;
    const [bk, od, nv, br] = await Promise.all([
      rd ? supabase.from('qt_target_book').select('*').eq('rebalance_date', rd).order('rank') : { data: [] },
      rd ? supabase.from('qt_orders').select('symbol,side,qty,status,filled_qty,filled_avg_price,time_in_force')
        .eq('rebalance_date', rd).neq('status', 'dry_run') : { data: [] },
      navP,
      brakeP,
    ]);
    if (bk.error) throw bk.error;
    if (nv.error) throw nv.error;
    setBook(bk.data || []);
    setBrake(br?.data?.[0] || null);
    // Several order rows can exist per symbol (an expired opening order plus
    // the day order that actually filled) — a FILLED row always wins.
    const om = {};
    (od.data || []).forEach((o) => {
      if (!om[o.symbol] || (o.status === 'filled' && om[o.symbol].status !== 'filled')) om[o.symbol] = o;
    });
    setOrders(om);
    // Show ONE book. qt_nav_daily keeps every epoch, but a paper account
    // restart (new account, funded back to $1,000,000) is a new book, not a
    // continuation: charting across the boundary would splice the retired
    // book's closing equity onto the new book's opening $1M and draw a jump
    // that never happened. Keep only rows from the most recent account.
    // 2026-11-02 (Joe: "how are these not the same exact?"): the snapshot
    // writers stamp spy/qqq/dia_close with the LATEST TRADE on a 15-minute
    // delayed feed, at whatever minute they run — 3:50 PM most days, 8:42 PM
    // on Fri Oct 30 (after-hours), 4:40 PM on Nov 2 — so the index rows were
    // never measured close-to-close (QQQ's stored "close" was 1.5% off the
    // official close on Oct 29). The benchmark rows now use the official
    // daily close from prices_eod, the same closes the market tape uses;
    // the snapshot value is kept only for a day the EOD ingest has not
    // reached yet.
    let navRows = nv.data || [];
    if (navRows.length) {
      const { data: px } = await supabase.from('prices_eod')
        .select('ticker,trade_date,close').in('ticker', ['SPY', 'QQQ', 'DIA'])
        .gte('trade_date', String(navRows[0].d).slice(0, 10)).order('trade_date').limit(5000);
      const COL = { SPY: 'spy_close', QQQ: 'qqq_close', DIA: 'dia_close' };
      const official = {};
      (px || []).forEach((q) => {
        const v = Number(q.close);
        if (Number.isFinite(v) && v > 0) (official[q.trade_date] ||= {})[COL[q.ticker]] = v;
      });
      navRows = navRows.map((r) => ({
        ...r,
        spy_snap: r.spy_close, qqq_snap: r.qqq_close, dia_snap: r.dia_close,
        ...(official[String(r.d).slice(0, 10)] || {}),
      }));
      // 2026-12-21 (health sweep): dividends are added back. On Fri Dec 18
      // SPY went ex a $2.34 dividend, so its price rose 1.15% while the S&P
      // 500 rose 1.46% — the market tape said +1.46%, this page said +1.15%
      // under the same name. The book is paid its own stocks' dividends, so
      // its benchmarks are too: from the first row, each fund's close is
      // scaled by the running product of (1 + dividend / ex-date close) over
      // its ex-dates, so the ex-day ratio is (close + dividend) / prior
      // close. Every ratio the page takes (Day, 1W, since start,
      // beta, the chart) is then a total return.
      const { data: dv } = await supabase.from('dividends')
        .select('ticker,ex_dividend_date,cash_amount').in('ticker', ['SPY', 'QQQ', 'DIA'])
        .gt('ex_dividend_date', String(navRows[0].d).slice(0, 10)).order('ex_dividend_date');
      const divs = { spy_close: [], qqq_close: [], dia_close: [] };
      (dv || []).forEach((x) => {
        const amt = Number(x.cash_amount);
        if (COL[x.ticker] && Number.isFinite(amt) && amt > 0) divs[COL[x.ticker]].push([String(x.ex_dividend_date).slice(0, 10), amt]);
      });
      Object.entries(divs).forEach(([col, list]) => {
        if (!list.length) return;
        let factor = 1; let prev = null; let k = 0;
        navRows = navRows.map((r) => {
          const d = String(r.d).slice(0, 10);
          const raw = r[col] == null ? null : Number(r[col]);
          // (P + D) / P0 on the ex-date: the dividend is measured against the
          // ex-date close itself (the prior close only if that day is missing).
          const base = raw != null && Number.isFinite(raw) && raw > 0 ? raw : prev;
          while (k < list.length && list[k][0] <= d) {
            if (base != null && base > 0) factor *= 1 + list[k][1] / base;
            k += 1;
          }
          if (raw != null && Number.isFinite(raw)) prev = raw;
          return raw == null || factor === 1 ? r : { ...r, [col]: raw * factor };
        });
      });
    }
    // 2026-08-28: pick the newest account that ACTUALLY HELD SOMETHING, not
    // simply the newest account. A funded-but-never-traded account produces
    // perfectly valid $1,000,000 / 0-position rows, and taking those as "the
    // book" is what made this page report a flat return and a positive
    // benchmark spread for a strategy that had been retired two days earlier.
    const heldAccounts = new Set(
      navRows.filter((r) => Number(r.n_positions) > 0).map((r) => r.account_number),
    );
    const tradedRows = navRows.filter((r) => heldAccounts.has(r.account_number));
    const srcRows = tradedRows.length ? tradedRows : navRows;
    const liveAccount = srcRows.length
      ? srcRows[srcRows.length - 1].account_number
      : null;
    // FAIL SAFE on an untagged newest row (2026-08-26). The old fallback
    // showed EVERY row when the newest one had no account_number, which is
    // the one case where splicing is guaranteed wrong — an untagged row is
    // almost always a fresh account whose writer forgot to stamp it. On
    // 2026-08-26 qt-live-sync inserted exactly such a row and this page
    // published a Day P&L of +$64,463 / +6.89% on an account holding
    // nothing: the new book's $1,000,000 cash minus the deleted book's last
    // equity of $935,537. Showing one lonely row is a cosmetic loss; showing
    // a return that never happened is not. Never fall back to unfiltered.
    setNav(liveAccount
      ? srcRows.filter((r) => r.account_number === liveAccount)
      : srcRows.slice(-1));
    setErr(null);
  }, []);

  // The whole read is retried before the page says the book could not be
  // loaded (LESSONS 9.50, extended 2026-12-10): with several MacroTilt tabs
  // opening at once, one request aborted on the stolen auth lock put "The book
  // could not be loaded (AbortError: Lock broken…)" on the page for a minute.
  const load = useCallback(async () => {
    try { await retryRead(loadOnce); } catch (ex) { setErr((prev) => prev ?? String(ex?.message || ex)); }
  }, [loadOnce]);

  // Live polling: refetch every 60s, keeping the previous frame while loading.
  useEffect(() => {
    load();
    const id = setInterval(load, 60_000);
    return () => clearInterval(id);
  }, [load]);

  const latestNav = nav && nav.length ? nav[nav.length - 1] : null;
  // The strategy's record starts the first day the account HELD stock. The
  // epoch's earlier rows are the funded account parking $1,000,000 in cash
  // before launch — account setup, not the strategy — so stats and the chart
  // begin at the first held row. Those cash rows still do one job: the S&P
  // close on the last of them is the benchmark's pre-launch baseline, so book
  // and index are measured from the same starting bell. Data-keyed, never
  // date-keyed (LESSONS 4.53): a memorial epoch that held stock from its first
  // row passes through unchanged.
  const heldIdx = nav ? nav.findIndex((r) => Number(r.n_positions) > 0) : -1;
  const heldNav = nav && heldIdx > 0 ? nav.slice(heldIdx) : nav;
  const spyBase = (() => {
    if (!nav || heldIdx <= 0) return null;
    for (let i = heldIdx - 1; i >= 0; i--) {
      if (nav[i].spy_close != null) return Number(nav[i].spy_close);
    }
    return null;
  })();
  const inceptionD = heldNav && heldNav.length ? heldNav[0].d : null;
  const inceptionShort = inceptionD
    ? fmtDate(inceptionD).replace(/, \d{4}$/, '')
    : null;
  const ls = useMemo(() => liveStats(heldNav, spyBase), [heldNav, spyBase]);
  const perf = useMemo(() => perfTable(nav, heldIdx), [nav, heldIdx]);
  const marks = useMemo(() => {
    const m = {}; (latestNav?.positions || []).forEach((p) => { m[p.symbol] = p; }); return m;
  }, [latestNav]);

  // Held since (Joe, 2026-11-02, the day the November rebalance filled: "I
  // think I have some new holdings as of today?" — the ledger could not say).
  // Walk the book's daily position records in date order: a name present on
  // a day it was absent the day before starts a run on that day; a name that
  // drops out ends its run, so a sell-out and later buy-back is a new run,
  // which matches the broker's average cost for the position. Derived from
  // records the page already loads — no new feed, nothing computed from
  // prices (LESSONS 9.28). Day counts are printed to the latest mark's date
  // and that date is named in the footnote (LESSONS 9.33).
  const heldSince = useMemo(() => {
    const run = {};
    (nav || []).forEach((r) => {
      const d = String(r.d).slice(0, 10);
      const now = new Set((r.positions || []).filter((p) => Number(p.qty) > 0).map((p) => p.symbol));
      Object.keys(run).forEach((sym) => { if (!now.has(sym)) delete run[sym]; });
      now.forEach((sym) => { if (!run[sym]) run[sym] = d; });
    });
    return run;
  }, [nav]);
  const latestMarkD = latestNav ? String(latestNav.d).slice(0, 10) : null;
  const daysHeld = useCallback((sym) => {
    const from = heldSince[sym];
    if (!from || !latestMarkD) return null;
    return Math.round((Date.parse(`${latestMarkD}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);
  }, [heldSince, latestMarkD]);

  // NOTHING HELD (2026-08-26). This whole page is built from qt_target_book —
  // the SCORED list — with live broker marks overlaid where they exist. When no
  // marks exist it silently fell back to each row's target_dollars, so a book
  // holding nothing rendered a full 40-name table titled "Holdings", with
  // weights, values and a sector breakdown. Joe read that as owning 40 stocks
  // while the account was 100% cash and had never traded. The list is a
  // shopping list until the orders fill; say so, loudly, everywhere.
  const nHeld = Object.keys(marks).length;
  const nothingHeld = nHeld === 0;
  // REBALANCE DAY (2026-11-02). The scored list is written in the morning and
  // its orders go in when the market is open, so for part of the first trading
  // day of the month the table lists names the account does not hold yet. Each
  // such row used to show a bare "—" for price and P&L with no reason. Name
  // the state instead: a row with no broker mark and no filled order is a buy
  // that has not gone in or filled yet.
  const pendingBuy = (sym) => !marks[sym] && orders[sym]?.status !== 'filled';
  const nPending = (book || []).filter((r) => pendingBuy(r.symbol)).length;
  const pendingCell = <span className="pp-pending" style={{ color: INK3, whiteSpace: 'nowrap' }}>not yet bought</span>;

  // "Aug 17 – Aug 25, 2026" — the dates of the epoch actually being shown, read
  // off the rows themselves. Nothing about the book's window is hardcoded any
  // more: a hardcoded inception is what survived its own account and printed a
  // return that never happened.
  // Live vs closed copy (2026-08-28, relaunch). The account-selection logic
  // above already switches the DATA to the newest account that actually holds
  // stock, so on launch morning this page starts charting the new book with no
  // deploy. The copy must flip with it: the retirement notice, "closed book"
  // eyebrow and card titles describe the Aug 17-25 book and would be lies over
  // a live one. One flag, derived from the displayed data itself — the book is
  // live when the latest displayed mark holds positions.
  // Live means BOTH: the displayed epoch holds stock AND its data is current.
  // The holdings-only version dressed the CLOSED book (whose final row holds
  // 40 positions) in live copy the moment it deployed — "LIVE · inception
  // Sep 1" over the dead book's -6.45%. Caught on the rendered page,
  // launch eve. Five calendar days clears any weekend+holiday gap; a book
  // stale beyond that has a dead pipeline and must not present itself as live.
  const lastMarkAgeDays = latestNav
    ? (Date.now() - new Date(latestNav.created_at || latestNav.d).getTime()) / 86_400_000
    : Infinity;
  // 2026-10-11: a current book the crash brake has moved to cash holds no
  // positions but is still the live book — without this it wore the retired
  // notice for as long as the brake stayed on.
  const brakeInCash = !!(brake && brake.stress_on);
  const bookIsLive = !!(latestNav && lastMarkAgeDays <= 5
    && (Number(latestNav.n_positions) > 0 || brakeInCash));
  // 2026-10-11 (Joe: "when the page loads it's some old crap on there").
  // Until the first fetch lands there is no book to describe, and "not live"
  // is not the same as "retired": the page painted the full closed-book
  // notice and a $1,000,000 "at inception" figure for the second or two
  // before the data arrived. While loading, say nothing about the book.
  // The same holds when the first fetch fails: report the failure, not a retirement.
  const loading = nav === null;

  // The dates of the record being shown — the HELD window, so a live book
  // reads "since Sep 1" rather than counting the pre-launch cash-parking days.
  const bookRan = (heldNav && heldNav.length)
    ? (() => {
        const a = fmtDate(heldNav[0].d);
        const b = fmtDate(heldNav[heldNav.length - 1].d);
        return a === b ? a : `${a.slice(0, -6)} – ${b}`;
      })()
    : null;

  const equity = latestNav ? Number(latestNav.equity) : 1_000_000;
  const cash = latestNav ? Number(latestNav.cash) : 1_000_000;
  const longMv = latestNav ? Number(latestNav.long_mv) : 0;
  const invested = equity > 0 ? longMv / equity : 0;
  const rebalDate = book && book.length ? book[0].rebalance_date : null;
  // A bare time ("marked 3:50 PM ET") cannot say WHICH 3:50 PM. Stamp the day
  // whenever the latest mark is not from today's ET session; on a live intraday
  // day this renders exactly as it always did.
  const markIsToday = latestNav?.created_at ? etDay(latestNav.created_at) === etDay(Date.now()) : false;
  const markDayET = latestNav?.created_at ? fmtDayET(latestNav.created_at) : null;
  const markedAt = latestNav?.created_at
    ? `marked ${markIsToday ? '' : `${markDayET}, `}${fmtTimeET(latestNav.created_at)}`
    : null;
  // What the day-change figures are ABOUT. Never the bare word "today" unless
  // the mark really is today's.
  const daySession = markIsToday ? 'today' : (markDayET ? `${markDayET} session` : 'last session');
  const dayShort = markIsToday ? 'today' : (markDayET ? markDayET.replace(/^\w+, /, '') : 'last session');
  // Joe, 2026-10-20: "Are these live prices or prices at close?" Say which.
  // A mark taken inside the regular session (9:30-16:00 ET) is a live price;
  // anything later is the day's close (the 16:50 ET snapshot) and is labelled
  // with the day it closed.
  //
  // 2026-10-29: "live" is a claim about the SESSION, not the mark (LESSONS
  // 4.32). A 3:50 PM mark read at 9 PM is not a live price: the market is
  // closed. And the after-close snapshot reads the broker's marks at the
  // moment it runs (5:10 PM or later), which include after-hours trading —
  // it is not the official close, so it is never called one. States —
  //   in session, market open        → "live prices · 2:10 PM ET"
  //   in session, market now closed  → "prices at 3:50 PM ET · after-close snapshot not taken yet"
  //   in session on an earlier day   → "prices at Thu, Oct 29, 3:50 PM ET"
  //   taken after the session        → "after-hours prices · 8:51 PM ET" (+ the day when not today)
  //   taken before the open          → "pre-market prices · 4:53 AM ET" (+ the day when not today)
  //   stamped exactly at the close   → "closing prices · Thu, Oct 29"
  // 2026-10-30 live check: an earlier day's 3:50 PM mark fell through to the
  // last state and read "after-hours prices · Thu, Oct 29, 3:50 PM ET" — a time
  // inside the session called after-hours. The time of day decides, on any day.
  const hhmmET = (ts) => new Date(ts).toLocaleTimeString('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' });
  const nowET = hhmmET(Date.now());
  const marketOpenNow = (() => {
    const dow = new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York', weekday: 'short' });
    const todayET = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
    // Holidays closed; half days close at 1 PM (health sweep 2026-12-25).
    return !['Sat', 'Sun'].includes(dow) && !NYSE_HOLIDAYS.has(todayET)
      && nowET >= '09:30' && nowET < sessionCloseHM(todayET);
  })();
  const markHM = latestNav?.created_at ? hhmmET(latestNav.created_at) : null;
  const markDayIso = latestNav?.created_at ? new Date(latestNav.created_at).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }) : null;
  const markCloseHM = sessionCloseHM(markDayIso);
  const markInSessionHours = markHM != null && markHM >= '09:30' && markHM < (markCloseHM === '13:00' ? '13:01' : '16:01');
  const markInSession = markInSessionHours && markIsToday;
  const markIsLivePrice = markInSession && marketOpenNow;
  const markAtClose = markHM === '16:00' || markHM === markCloseHM;   // the EOD snapshot runs at 16:00 on half days too
  const markAgeMin = latestNav?.created_at ? (Date.now() - new Date(latestNav.created_at).getTime()) / 60_000 : null;
  const markOverdue = markIsLivePrice && markAgeMin != null && markAgeMin > 15;
  const priceBasis = latestNav?.created_at
    ? (markOverdue
      ? `prices at ${fmtTimeET(latestNav.created_at)}`
      : markIsLivePrice
      ? `live prices · ${fmtTimeET(latestNav.created_at)}`
      : markAtClose
        ? `closing prices · ${markDayET || fmtDayET(latestNav.created_at)}`
        : markInSession
          ? `prices at ${fmtTimeET(latestNav.created_at)} · after-close snapshot not taken yet`
          : markInSessionHours
            ? `prices at ${markDayET ? `${markDayET}, ` : ''}${fmtTimeET(latestNav.created_at)}`
            : markHM < '09:30'
              // 2026-12-01 sweep: the 4:53 AM overnight sync read "after-hours
              // prices". Before the 9:30 open it is the pre-market.
              ? `pre-market prices · ${markIsToday ? '' : `${markDayET}, `}${fmtTimeET(latestNav.created_at)}`
              : `after-hours prices · ${markIsToday ? '' : `${markDayET}, `}${fmtTimeET(latestNav.created_at)}`)
    : null;

  // 2026-11-23 weekly check (and 11-16): "LIVE PRICES · 9:50 AM" read at 9:52
  // looked frozen. It was not — the broker's marks are synced every ten
  // minutes during the session and the stamp is the time of the last sync —
  // but the page never said so. The header line now states the rhythm, and
  // says so plainly when a sync is late (more than 15 minutes old in an open
  // session) instead of going on calling an old mark live.
  const priceBasisHead = !priceBasis ? null
    : markOverdue ? `${priceBasis} · the 10-minute update is late`
      : markIsLivePrice ? `${priceBasis} · updated every 10 minutes`
        : priceBasis;

  // The two marks the DAY column runs between, in words.
  const prevNav = nav && nav.length >= 2 ? nav[nav.length - 2] : null;
  const markWords = (row) => {
    if (!row?.created_at) return null;
    const sameDay = etDay(row.created_at) === etDay(Date.now());
    return `${sameDay ? 'today' : fmtDayET(row.created_at)}, ${fmtTimeET(row.created_at)}`;
  };
  const dayBasis = prevNav && latestNav && markWords(prevNav) && markWords(latestNav)
    ? `from the marks taken ${markWords(prevNav)} to the marks taken ${markWords(latestNav)}${markIsLivePrice ? ' (live prices)' : ''}`
    : null;

  const weights = (latestNav?.positions || [])
    .map((p) => ({ s: p.symbol, w: Number(p.mv) / equity })).sort((a, b) => b.w - a.w);
  const top5 = weights.slice(0, 5).reduce((s, x) => s + x.w, 0);
  const largest = weights[0] || null;
  const medVol = useMemo(() => {
    const vs = (book || []).map((r) => Number(r.vol)).filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
    return vs.length ? vs[Math.floor(vs.length / 2)] : null;
  }, [book]);

  const filled = Object.values(orders).filter((o) => o.status === 'filled').length;
  const working = Object.values(orders).filter((o) => !['filled', 'canceled', 'rejected', 'expired'].includes(o.status)).length;

  // Contributors/detractors in bp of NAV — two rankings, both shown: the
  // session's movers (when the broker marks carry a day P&L) and the winners
  // and losers since entry.
  const attribution = useMemo(() => {
    const ps = (latestNav?.positions || []).map((p) => ({
      s: p.symbol,
      day: p.upl_day != null && Number.isFinite(Number(p.upl_day)) ? Number(p.upl_day) : null,
      since: Number.isFinite(Number(p.upl)) ? Number(p.upl || 0) : null,
    }));
    if (ps.length < 8) return null;
    const rank = (key) => {
      const xs = ps.filter((p) => p[key] != null).map((p) => ({ s: p.s, usd: p[key], bp: (p[key] / equity) * 10000 }))
        .filter((p) => Number.isFinite(p.bp)).sort((a, b) => b.bp - a.bp);
      return xs.length >= 8 ? { top: xs.slice(0, 5), bottom: xs.slice(-5).reverse() } : null;
    };
    const day = rank('day'), since = rank('since');
    return day || since ? { day, since } : null;
  }, [latestNav, equity]);

  // Sector / market-cap / liquidity rollups from the book + live weights.
  const bookMeta = useMemo(() => {
    if (!book || !book.length) return null;
    const w = (sym) => (marks[sym] ? Number(marks[sym].mv) / equity : 1 / book.length);
    const sectors = {};
    book.forEach((r) => {
      const k = r.sector || 'Unclassified';
      const ind = r.industry || 'Other';
      const sk = sectors[k] || (sectors[k] = { weight: 0, n: 0, inds: {} });
      sk.weight += w(r.symbol); sk.n += 1;
      const ik = sk.inds[ind] || (sk.inds[ind] = { weight: 0, n: 0, syms: [] });
      ik.weight += w(r.symbol); ik.n += 1; ik.syms.push(r.symbol);
    });
    const secList = Object.entries(sectors).map(([name, v]) => ({
      name, weight: v.weight, n: v.n,
      industries: Object.entries(v.inds)
        .map(([iname, iv]) => ({ name: iname, weight: iv.weight, n: iv.n, syms: iv.syms }))
        .sort((a, b) => b.weight - a.weight),
    })).sort((a, b) => b.weight - a.weight);
    const nIndustries = new Set(book.map((r) => r.industry).filter(Boolean)).size;
    const BUCKETS = [['Mega (≥$200B)', 200e9, Infinity], ['Large ($10–200B)', 10e9, 200e9],
                     ['Mid ($2–10B)', 2e9, 10e9], ['Small (<$2B)', 0, 2e9]];
    const caps = BUCKETS.map(([name, lo, hi]) => {
      const rows = book.filter((r) => r.market_cap != null && Number(r.market_cap) >= lo && Number(r.market_cap) < hi);
      return { name, n: rows.length, weight: rows.reduce((t, r) => t + w(r.symbol), 0) };
    }).filter((b) => b.n > 0);
    const mcaps = book.map((r) => Number(r.market_cap)).filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
    const medMcap = mcaps.length ? mcaps[Math.floor(mcaps.length / 2)] : null;
    const dtl = book.map((r) => {
      const mv = marks[r.symbol] ? Number(marks[r.symbol].mv) : Number(r.target_dollars);
      const a = Number(r.addv);
      return Number.isFinite(a) && a > 0 ? mv / (0.2 * a) : null;
    }).filter((v) => v != null);
    const worstDtl = dtl.length ? Math.max(...dtl) : null;
    const wavgAddv = book.reduce((t, r) => t + (Number(r.addv) || 0) * w(r.symbol), 0);
    return { secList, caps, medMcap, worstDtl, wavgAddv, covered: mcaps.length, nIndustries };
  }, [book, marks, equity]);

  const needs = (have, want) => `needs ${Math.max(want - have, 0)} more trading days`;
  const fillCell = (r) => {
    const o = orders[r.symbol]; const m = marks[r.symbol];
    const px = m?.avg_entry ? Number(m.avg_entry) : (o?.status === 'filled' ? Number(o.filled_avg_price) : null);
    if (px) return <span style={{ color: INK }}>{fmtUsd(px, 2)}</span>;
    if (o && !['filled', 'expired'].includes(o.status)) {
      return <span style={{ color: WARN, fontSize: 'var(--v13-t2)' }}>◷ {o.status.replace(/_/g, ' ')}</span>;
    }
    return <span style={{ color: INK3 }}>—</span>;
  };


  // Days-to-liquidate per name, for the liquidity alert (same yardstick as the
  // Market cap & liquidity card: 20% of average daily dollar volume).
  const dtlBySym = useMemo(() => {
    const out = {};
    (book || []).forEach((r) => {
      const mv = marks[r.symbol] ? Number(marks[r.symbol].mv) : Number(r.target_dollars);
      const a = Number(r.addv);
      out[r.symbol] = Number.isFinite(a) && a > 0 ? mv / (0.2 * a) : null;
    });
    return out;
  }, [book, marks]);

  const cockpit = useRiskCockpit({ latestNav, rebalDate });
  const riskAsOf = cockpit.asOf ? fmtDate(cockpit.asOf).replace(/, \d{4}$/, '') : null;

  // The rows of the holdings table: this month's list, plus any name the
  // account still holds that is not on it (on a rebalance morning, last
  // month's names until their sells fill) — so the totals row adds up to the
  // stock the account actually owns.
  const ledgerRows = useMemo(() => {
    if (!book) return null;
    const inBook = new Set(book.map((r) => r.symbol));
    const extra = Object.keys(marks).filter((s) => !inBook.has(s)).map((s) => ({ symbol: s, company: null }));
    return [...book, ...extra];
  }, [book, marks]);
  // The date of the prices in the table (New York date of the latest mark).
  const priceDateET = latestNav?.created_at
    ? new Date(latestNav.created_at).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }) : null;
  const yearAgo = useYearAgoCloses(ledgerRows ? ledgerRows.map((r) => r.symbol) : [], priceDateET);
  const { holdMarks, cycleMark } = useHoldingMarks();
  const filteredBook = useMemo(() => {
    if (!ledgerRows) return [];
    const q = query.trim().toUpperCase();
    return q ? ledgerRows.filter((r) => r.symbol.toUpperCase().includes(q) || String(r.company || '').toUpperCase().includes(q)) : ledgerRows;
  }, [ledgerRows, query]);

  // The holdings table (2026-12-11 redesign, Joe): Name, Weight, Price, Day %,
  // Day P&L $, Total P&L $, Total P&L %, Value, Days held, 1-yr return. Sorted
  // by Day P&L to start; a totals row closes it. Green and red are used on the
  // four P&L columns only. Every other measure the old ledger carried stays
  // one click away under "Columns". The table id moved to -v3 so a layout
  // saved against the old columns does not hide the new ones.
  const holdingsColumns = useMemo(() => {
    const rs = cockpit.risk?.riskShare || {};
    const fz = cockpit.factorZ || {};
    const num = (v) => (v == null ? null : Number(v));
    const m = (r) => marks[r.symbol];
    const mNum = (r, k) => (m(r) && Number.isFinite(Number(m(r)[k])) ? Number(m(r)[k]) : null);
    const pl = (v) => (v == null ? 'muted' : v > 0 ? 'up' : v < 0 ? 'dn' : '');
    const dash = <span className="fl">—</span>;
    const yearRet = (r) => { const a = yearAgo[r.symbol], p = mNum(r, 'price'); return a && p != null ? p / a - 1 : null; };
    return [
      { key: 'company', label: 'Name', align: 'l', width: 200, noHide: true, sortValue: (r) => r.symbol,
        render: (r) => (
          <button type="button" className="pp-name" onClick={() => onOpenTicker && onOpenTicker(r.symbol)} title={r.company || undefined}>
            <span className="pp-name-t">{r.symbol}</span>
            <span className="pp-name-co">{r.company ? shortName(r.company) : ''}</span>
          </button>
        ) },
      ...(holdMarks ? [{ key: 'pr', label: 'P/R', align: 'l', width: 56, sortValue: (r) => holdMarks[r.symbol] || 'TBD',
        render: (r) => { const k = holdMarks[r.symbol] || 'TBD'; return (
          <button type="button" className={`pp-mark ${k === 'P' ? 'up' : k === 'R' ? 'dn' : 'fl'}`} onClick={(e) => { e.stopPropagation(); cycleMark(r.symbol); }}>{k}</button>
        ); } }] : []),
      { key: 'weight', label: 'Weight', tip: TIPS.weight, align: 'r', width: 72, sortValue: (r) => (mNum(r, 'mv') != null ? mNum(r, 'mv') / equity : null),
        render: (r) => (mNum(r, 'mv') != null ? fmtPctPlain(mNum(r, 'mv') / equity, 1) : dash) },
      { key: 'last', label: 'Price', tip: TIPS.last, align: 'r', width: 84, sortValue: (r) => mNum(r, 'price'),
        render: (r) => (mNum(r, 'price') != null ? fmtUsd(mNum(r, 'price'), 2) : pendingBuy(r.symbol) ? pendingCell : dash) },
      { key: 'daypc', label: 'Day %', tip: 'The stock’s move since the prior close.', align: 'r', width: 72, sortValue: (r) => mNum(r, 'upl_day_pc'),
        cellClass: (r) => pl(mNum(r, 'upl_day_pc')), render: (r) => (mNum(r, 'upl_day_pc') != null ? fmtPct(mNum(r, 'upl_day_pc'), 2) : '—') },
      { key: 'dayusd', label: 'Day P&L $', tip: 'What the position made or lost since the prior close.', align: 'r', width: 92, sortValue: (r) => mNum(r, 'upl_day'),
        cellClass: (r) => pl(mNum(r, 'upl_day')), render: (r) => (mNum(r, 'upl_day') != null ? fmtSignedUsd(mNum(r, 'upl_day')) : '—') },
      { key: 'pnl', label: 'Total P&L $', tip: TIPS.pnl, align: 'r', width: 96, sortValue: (r) => mNum(r, 'upl'),
        cellClass: (r) => pl(mNum(r, 'upl')), render: (r) => (mNum(r, 'upl') != null ? fmtSignedUsd(mNum(r, 'upl')) : '—') },
      { key: 'pnlpc', label: 'Total P&L %', tip: TIPS.pnl, align: 'r', width: 90, sortValue: (r) => mNum(r, 'uplpc'),
        cellClass: (r) => pl(mNum(r, 'uplpc')), render: (r) => (mNum(r, 'uplpc') != null ? fmtPct(mNum(r, 'uplpc'), 1) : '—') },
      { key: 'value', label: 'Value', tip: TIPS.value, align: 'r', width: 96, sortValue: (r) => mNum(r, 'mv'),
        render: (r) => (mNum(r, 'mv') != null ? fmtUsd(mNum(r, 'mv')) : dash) },
      { key: 'days', label: 'Days held', tip: TIPS.days, align: 'r', width: 72, sortValue: (r) => daysHeld(r.symbol),
        render: (r) => { const d = daysHeld(r.symbol); return d == null ? dash : String(d); } },
      { key: 'yr1', label: '1-yr return', tip: 'The stock’s price change over the past 12 months: today’s price against its close a year ago. Dividends are not included.', align: 'r', width: 90, sortValue: yearRet,
        render: (r) => { const v = yearRet(r); return v == null ? dash : fmtPct(v, 1); } },
      { key: 'risk', label: 'Risk share', tip: RISK_TIPS.mctr, align: 'r', width: 76, hidden: true, sortValue: (r) => (rs[r.symbol] != null ? rs[r.symbol] : null),
        render: (r) => (rs[r.symbol] != null ? fmtPctPlain(rs[r.symbol], 1) : dash) },
      { key: 'factor', label: 'Style', tip: RISK_TIPS.factor, align: 'l', width: 90, hidden: true, sortValue: (r) => (primaryFactor(fz[r.symbol])?.label ?? null),
        render: (r) => { const p = primaryFactor(fz[r.symbol]); return p ? p.label : dash; } },
      { key: 'held', label: 'Held since', tip: TIPS.held, align: 'r', width: 84, hidden: true, sortValue: (r) => (heldSince[r.symbol] ? Date.parse(`${heldSince[r.symbol]}T12:00:00Z`) : null),
        render: (r) => (heldSince[r.symbol] ? fmtDate(heldSince[r.symbol]).replace(/, \d{4}$/, '') : dash) },
      { key: 'cost', label: 'Avg cost', tip: TIPS.cost, align: 'r', width: 84, hidden: true,
        sortValue: (r) => { const o = orders[r.symbol]; return mNum(r, 'avg_entry') ?? (o?.status === 'filled' ? Number(o.filled_avg_price) : null); },
        render: (r) => fillCell(r) },
      { key: 'sector', label: 'Sector', tip: TIPS.sector, align: 'l', width: 130, hidden: true, sortValue: (r) => r.sector || null,
        render: (r) => r.sector || '—' },
      { key: 'profitability', label: 'Profitability', tip: TIPS.profitability, align: 'r', width: 90, hidden: true, sortValue: (r) => num(r.gp_a),
        render: (r) => (r.gp_a == null ? '—' : Number(r.gp_a).toFixed(2)) },
      { key: 'buybacks', label: 'Buybacks', tip: TIPS.buybacks, align: 'r', width: 84, hidden: true, sortValue: (r) => num(r.iss),
        render: (r) => (r.iss == null ? '—' : fmtPct(Number(r.iss), 1)) },
      { key: 'exit', label: 'Days to sell', tip: TIPS.dtl, align: 'r', width: 84, hidden: true, sortValue: (r) => (dtlBySym[r.symbol] ?? null),
        render: (r) => (dtlBySym[r.symbol] == null ? '—' : dtlBySym[r.symbol] < 0.1 ? '< 0.1' : dtlBySym[r.symbol].toFixed(1)) },
    ];
  }, [cockpit.risk, cockpit.factorZ, marks, orders, equity, onOpenTicker, fillCell, dtlBySym, heldSince, daysHeld, yearAgo, holdMarks, cycleMark]);


  // Phone width: the chart is drawn shorter.
  const [phone, setPhone] = useState(() => (typeof window !== 'undefined' ? window.innerWidth <= 860 : false));
  useEffect(() => {
    const on = () => setPhone(window.innerWidth <= 860);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  // Tile state: chart window and lines, the two tabbed tiles.
  const [range, setRange] = useState('since');
  const [lineOn, setLineOn] = useState({ paper: true, spx: true, ndx: true, dji: true });
  const [attrTab, setAttrTab] = useState('day');
  const [expTab, setExpTab] = useState('sector');

  if (loading) {
    return (
      <div className="mt-terminal tm-paper">
        <main className="tm-main">
          <section className="tm-titlebar"><span className="tm-title">QUALITY TREND</span><span className="tm-tag">PAPER BOOK</span></section>
          <div aria-live="polite" className="tm-loading">{err ? `The book could not be loaded (${err}). Refresh to retry.` : 'LOADING THE BOOK…'}</div>
        </main>
      </div>
    );
  }

  const perfRows = perf ? perf.rows : PERF_ROWS.map((r) => ({ ...r, day: {}, w1: {}, m1: {}, since: {} }));
  const bookRow = perfRows[0];
  const signPct = (v, dp = 2) => (v == null || !Number.isFinite(Number(v)) ? '—' : `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(Number(v) * 100).toFixed(dp)}%`);
  const signCls = (v) => (v == null || !Number.isFinite(Number(v)) ? 'fl' : v > 0 ? 'up' : v < 0 ? 'down' : 'fl');
  const cr = cockpit.risk; const dc = cockpit.decomp;
  const riskNote = cockpit.status === 'loading' ? 'Loading…'
    : cockpit.status === 'error' ? 'Risk figures could not be loaded. Refresh to retry.'
      : cockpit.row == null ? 'Risk figures print after the first close.'
        : null;
  const needsDays = (want) => `Prints after ${Math.max(want - (cockpit.have || 0), 0)} more sessions of price history.`;
  const startLbl = inceptionShort || 'the start';

  // Monthly returns, one per month, from the book's first HELD day (the cash
  // rows before launch are account setup, not a month the book was invested).
  const monthly = (() => {
    const months = {};
    const series = nav && heldIdx > 0 ? nav.slice(heldIdx - 1) : (nav || []);
    series.forEach((r, i) => {
      if (i === 0) return;
      const prev = Number(series[i - 1].equity), cur = Number(r.equity);
      const key = String(r.d).slice(0, 7);
      months[key] = (1 + (months[key] ?? 0)) * (cur / prev) - 1;
    });
    if (series.length >= 1 && !(heldIdx > 0)) {
      const first = series[0];
      const key = String(first.d).slice(0, 7);
      months[key] = (1 + Number(first.equity) / START_CAPITAL - 1) * (1 + (months[key] ?? 0)) - 1;
    }
    const keys = Object.keys(months).sort();
    return { months, keys, n: keys.length };
  })();
  const todayMonth = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }).slice(0, 7);
  const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthMax = Math.max(...monthly.keys.map((k) => Math.abs(monthly.months[k])), 0.0001);

  // The backtest's own statistics — a simulated history, not the live book.
  const btRows = [
    ['ret', 'Return per year', BT_STATS.cagr, BT_SPX.cagr], ['vol', 'Volatility', BT_STATS.vol, BT_SPX.vol],
    ['sharpe', 'Sharpe ratio', BT_STATS.sharpe, BT_SPX.sharpe], ['sortino', 'Sortino ratio', BT_STATS.sortino, BT_SPX.sortino],
    ['maxdd', 'Backtest max drawdown', BT_STATS.maxdd, BT_SPX.maxdd], ['worst', 'Worst year', BT_STATS.worst, BT_SPX.worst],
  ];

  const rsSorted = Object.entries(cockpit.risk?.riskShare || {}).map(([s, v]) => ({ s, v: Number(v) })).filter((x) => Number.isFinite(x.v)).sort((a, b) => b.v - a.v);
  const topRisk = rsSorted[0] || null;
  const bookBeta = dc?.beta ?? ls?.beta ?? null;
  const alerts = cockpit.alerts || null;
  const nAlerts = alerts ? alerts.length : null;

  // "Prices as of <day> <date> close" — the one line under the chart. While
  // the market is open and the latest mark is live, it gives the time instead.
  const asOfDay = latestNav ? new Date(`${String(latestNav.d).slice(0, 10)}T12:00:00`)
    .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '') : null;
  const asOfLine = !latestNav ? null
    : markIsLivePrice ? `Prices as of ${fmtTimeET(latestNav.created_at)}, ${asOfDay}`
      // 2026-12-18: the header called the same marks "after-hours prices" while
      // this line called them the close. The book is the broker's marks; only the
      // index lines are closes.
      : markAtClose ? `Prices as of ${asOfDay} close`
        : `Book at the broker\u2019s ${fmtTimeET(latestNav.created_at)} prices, ${asOfDay} \u00b7 indexes at the close`;
  // The day the Day figures belong to: "Today" only when it is today's session.
  const dayWord = markIsToday ? 'Today' : (asOfDay || 'Last session');

  const vsSpx = ls?.since != null && ls?.spxSince != null
    ? (Math.round(ls.since * 1e4) - Math.round(ls.spxSince * 1e4)) / 1e4 : null; // from the figures as printed (LESSONS 9.12)
  const kpis = [
    { l: 'Book value', v: latestNav ? fmtUsd(equity) : '—', s: `Started at $1,000,000${inceptionShort ? ` on ${inceptionShort}` : ''}` },
    { l: `Day P&L · ${dayWord}`, v: bookRow.day?.usd != null ? fmtSignedUsd(bookRow.day.usd) : '—', v2: bookRow.day?.pct != null ? signPct(bookRow.day.pct) : null, cls: signCls(bookRow.day?.usd) },
    { l: 'Since start', v: ls ? signPct(ls.since) : '—', s: `since ${startLbl}`, cls: ls ? signCls(ls.since) : 'fl' },
    { l: 'vs S&P since start', v: vsSpx != null ? `${vsSpx > 0 ? '+' : vsSpx < 0 ? '−' : ''}${Math.abs(vsSpx * 100).toFixed(2)} points` : '—', s: ls?.spxSince != null ? `S&P 500 ${signPct(ls.spxSince)}` : 'Prints with the second close', cls: signCls(vsSpx) },
    { l: 'Live max drawdown', v: ls ? fmtPctPlain(ls.maxdd) : '—', s: `since ${startLbl}`, cls: ls && ls.maxdd < 0 ? 'down' : 'fl' },
    { l: 'Volatility', v: ls?.vol != null ? fmtPctPlain(ls.vol) : '—', s: ls?.vol != null ? 'annualized' : 'Prints after 20 sessions', cls: ls?.vol == null ? 'fl' : '' },
    { l: 'Beta', v: bookBeta != null ? bookBeta.toFixed(2) : '—', s: 'vs S&P 500', cls: bookBeta == null ? 'fl' : '' },
  ];

  const tabs = (value, set, items, label) => (
    <div className="pp-tabs" role="tablist" aria-label={label}>
      {items.map(([id, text]) => (
        <button key={id} type="button" role="tab" aria-selected={value === id} className={`tm-pill pp-tab${value === id ? ' on' : ''}`} onClick={() => set(id)}>{text}</button>
      ))}
    </div>
  );
  /* 2026-12-21 (Joe, Macro Landscape: "Just put RTS, EQ…"): a tile header is
     its code; the title carries only what the code does not already say. */
  const head = (code, title = null, right = null) => (
    <div className="tm-phead pp-head"><span className="tm-code">{code}</span>{title ? <span className={`tm-ptitle${right ? '' : ' tm-ptitle--grow'}`}>{title}</span> : null}{right ? <><span className="tm-pfill" />{right}</> : null}</div>
  );

  // Contributors and detractors: top 5 and bottom 5, Today or Since start.
  const attrSet = attribution ? (attrTab === 'day' ? attribution.day : attribution.since) : null;
  const attrList = (rows, title) => (
    <div className="pp-attr-col">
      <div className="pp-subhead">{title}</div>
      {rows.map((p) => (
        <button key={p.s} type="button" className="tm-row pp-attr-row rd-num" onClick={() => onOpenTicker && onOpenTicker(p.s)}>
          <span className="pp-attr-t">{p.s}</span>
          <span className={signCls(p.usd)}>{fmtSignedUsd(p.usd)}</span>
          {/* A share that rounds to zero prints "0 bp" in neither colour, never a red "−0 bp" (LESSONS 9.42 rule 4; 9.59). */}
          {(() => { const b = Math.round(Number(p.bp)); return <span className={signCls(b)}>{b > 0 ? '+' : b < 0 ? '−' : ''}{Number.isFinite(b) ? Math.abs(b) : '—'} bp</span>; })()}
        </button>
      ))}
    </div>
  );

  const riskCells = [
    ['Volatility', ls?.vol != null ? fmtPctPlain(ls.vol) : '—', 'annualized', ''],
    ['Beta vs S&P', bookBeta != null ? bookBeta.toFixed(2) : '—', 'past year, daily', ''],
    ['Tracking error', ls?.te != null ? fmtPctPlain(ls.te) : '—', 'annualized', ''],
    [`Live max drawdown (since ${startLbl})`, ls ? fmtPctPlain(ls.maxdd) : '—', 'worst fall from a high', ls && ls.maxdd < 0 ? 'down' : ''],
    ['Off peak', ls ? fmtPctPlain(ls.ddFromPeak, 2) : '—', 'below the book’s high', ls && ls.ddFromPeak < 0 ? 'down' : ''],
    ['Largest single risk', topRisk ? topRisk.s : '—', topRisk ? `${fmtPctPlain(topRisk.v, 1)} of the book’s risk` : (riskNote || needsDays(250)), ''],
  ];

  const tiltRows = FACTOR_ORDER.map((f) => {
    const L = cockpit.factorLoading?.[f];
    const a = L?.active;
    const w = a == null ? 0 : Math.min(Math.abs(a) / 2.5, 1) * 50;
    return { f, name: FACTOR_NAMES[f], a, w, left: a == null ? 50 : a >= 0 ? 50 : 50 - w };
  });
  const srcShown = dc ? tieOut([dc.market, dc.specific, dc.style], dc.market + dc.specific + dc.style) : [];
  const secShown = bookMeta ? tieOut(bookMeta.secList.map((x) => x.weight), latestNav ? invested : null) : [];
  const srcRows = dc ? [
    ['The whole market', srcShown[0], 'market'], ['Company news', srcShown[1], 'specific'], ['Style tilts', srcShown[2], 'style'],
  ] : null;
  const shockRows = cockpit.shocks ? [
    ...cockpit.shocks.map((e) => ({ k: e.id, n: e.label, a: e.index, b: e.book, c: e.book_brake })),
    ...(cockpit.vix ? [{ k: 'vix', n: 'VIX jumps to 40', a: cockpit.vix.index, b: cockpit.vix.book, c: cockpit.vix.book }] : []),
  ] : null;

  const notice = (
    <>
      {!bookIsLive && (
        <section className="tm-panel tm-notice rd-rise d1">
          <div className="tm-phead"><span className="tm-code tm-code--red">RETIRED</span><span className="tm-ptitle">NOTHING HERE IS TRADING</span></div>
          <div className="tm-notice-body">
            <b>The paper account today holds $1,000,000 in cash and owns nothing.</b> Every number below belongs to a DIFFERENT,
            now-deleted account — the one that ran {bookRan || 'until it was closed'}. It is history, not a position.
            {' '}Quality Trend was retired on {RETIRED_ON}.
          </div>
        </section>
      )}
      {nothingHeld && !err && book && book.length ? (
        <section className="tm-panel tm-notice rd-rise d1">
          <div className="tm-notice-body"><b>These are not holdings.</b> The account holds no shares; the list is what the model intends to buy.</div>
        </section>
      ) : null}
    </>
  );

  // Totals row of the holdings table: the stock the account owns.
  const held = (latestNav?.positions || []).filter((p) => Number(p.qty) > 0);
  const tot = (k) => (held.length && held.every((p) => Number.isFinite(Number(p[k]))) ? held.reduce((t, p) => t + Number(p[k]), 0) : null);
  const totMv = tot('mv'), totUpl = tot('upl'), totDay = tot('upl_day');
  const plCls = (v) => (v == null ? '' : v > 0 ? 'up' : v < 0 ? 'dn' : '');
  // Cash row above the total, so the table adds up to the book value at the
  // top of the page: stock value + cash = account equity (Joe, 2026-12-19).
  const cashOk = Number.isFinite(cash);
  const bookTot = totMv != null && cashOk ? totMv + cash : null;
  /* 2026-12-21 (weekly check): the total row read "+$50,622 · +4.8%" beside a
     book up 10.88% since start. Both were right — the rows are the stocks held
     now, and the book has also banked gains on stocks it sold at rebalances —
     but nothing said so. The difference gets its own row, and the total row
     carries the book's own since-start figures, so the column adds up. */
  const sinceUsd = bookRow?.since?.usd, sincePct = bookRow?.since?.pct;
  const soldUsd = sinceUsd != null && totUpl != null ? sinceUsd - totUpl : null;
  const holdSummary = held.length ? [{
    label: 'Cash',
    strong: false,
    cells: {
      weight: { value: cashOk && equity ? fmtPctPlain(cash / equity, 1) : '—' },
      value: { value: cashOk ? fmtUsd(cash) : '—' },
    },
  }, ...(soldUsd != null && Math.abs(soldUsd) >= 1 ? [{
    label: soldUsd >= 0 ? 'Gains on stocks sold' : 'Losses on stocks sold',
    strong: false,
    cells: {
      pnl: { value: fmtSignedUsd(soldUsd), cls: plCls(soldUsd) },
    },
  }] : []), {
    label: 'Total',
    cells: {
      weight: { value: bookTot != null && equity ? fmtPctPlain(bookTot / equity, 1) : '—' },
      // The book's Day % (the key number and the returns table's Book row):
      // the same dollars over the book's value at the prior close, cash
      // included — so the page prints one Day % for one Day P&L.
      daypc: { value: bookRow.day?.pct != null ? fmtPct(bookRow.day.pct, 2) : '—', cls: plCls(totDay) },
      dayusd: { value: totDay != null ? fmtSignedUsd(totDay) : '—', cls: plCls(totDay) },
      pnl: sinceUsd != null
        ? { value: fmtSignedUsd(sinceUsd), cls: plCls(sinceUsd) }
        : { value: totUpl != null ? fmtSignedUsd(totUpl) : '—', cls: plCls(totUpl) },
      pnlpc: sincePct != null
        ? { value: fmtPct(sincePct, 2), cls: plCls(sincePct) }
        : { value: totUpl != null && totMv != null ? fmtPct(totUpl / (totMv - totUpl), 1) : '—', cls: plCls(totUpl) },
      value: { value: bookTot != null ? fmtUsd(bookTot) : '—' },
    },
  }] : [];

  const holdTitle = nothingHeld
    ? `TARGET LIST · ${book?.length ?? 0} NAMES, NOT YET OWNED`
    : `${nHeld} ${nHeld === 1 ? 'STOCK' : 'STOCKS'}${query.trim() ? ` · SHOWING ${filteredBook.length}` : ''}`;

  return (
    <div className="mt-terminal tm-paper">
      <main className="tm-main pp-main">

        {/* ── title bar ───────────────────────────────────────────────── */}
        <section className="tm-titlebar rd-rise d1" aria-label="Quality Trend paper book">
          <div className="tm-titleleft">
            <span className="tm-title">QUALITY TREND</span>
            <span className="tm-tag">PAPER BOOK</span>
          </div>
          <div className="tm-titledesc">High-quality stocks with strong momentum, rebalanced every month.</div>
          <div className="tm-pfill" />
          <div className="tm-marks rd-num">{priceBasisHead ? priceBasisHead.toUpperCase() : 'NO PRICES YET'}</div>
          <Link to="/methodology#portfolio" className="tm-plink pp-howlink">How this is calculated ▸</Link>
        </section>

        {notice}

        <div className="pp-grid">
          {/* ── row 1: key numbers ───────────────────────────────────── */}
          <section className="tm-kpis pp-kpis pp-span-12 pp-o-kpis rd-rise d2" aria-label="Key numbers">
            {kpis.map((k) => (
              <div key={k.l} className="tm-kpi">
                <div className="tm-k">{k.l.toUpperCase()}</div>
                <div className={`tm-kpi-v rd-num ${k.cls || ''}`}>{k.v}{k.v2 ? <span className="pp-kpi-v2"> {k.v2}</span> : null}</div>
                {k.s ? <div className="tm-s">{k.s}</div> : null}
              </div>
            ))}
          </section>

          {/* ── row 2: chart (8) + returns (4) ───────────────────────── */}
          <section className="tm-panel pp-tile pp-span-8 pp-o-chart rd-rise d3" aria-label="Performance">
            {head('PERF', 'INDEXED TO 100', tabs(range, setRange, RANGES.map((r) => [r.id, r.label]), 'Timeframe'))}
            <div className="pp-chips" aria-label="Lines on the chart">
              {(perf ? perf.curve.series : []).map((s) => (
                <button key={s.id} type="button" aria-pressed={lineOn[s.id]} className={`pp-chip${lineOn[s.id] ? ' on' : ''}`}
                  onClick={() => setLineOn((o) => ({ ...o, [s.id]: !o[s.id] }))}>
                  <span className="pp-chip-sw" style={{ background: s.color }} />{s.name}
                </button>
              ))}
            </div>
            <div className="tm-chartwrap pp-chartwrap">
              {perf && perf.curve.dates.length >= 2
                ? <PerfChart curve={perf.curve} range={range} on={lineOn} height={phone ? 220 : 300} />
                : <div className="tm-empty">The chart starts drawing at the second close.</div>}
            </div>
            {asOfLine && <div className="pp-asof rd-num">{asOfLine}</div>}
          </section>

          <section className="tm-panel pp-tile pp-span-4 pp-o-returns rd-rise d3" aria-label="Returns">
            {head('RET')}
            <div className="pp-ret rd-num">
              <div className="tm-cols pp-ret-row pp-ret-cols"><span /><span className="r">DAY</span><span className="r">1W</span><span className="r">1M</span><span className="r">SINCE START</span></div>
              {perfRows.map((r) => (
                <div key={r.id} className="tm-row pp-ret-row">
                  <span className="pp-ret-name"><span className="pp-chip-sw" style={{ background: LINE_COLOR[r.id] }} />{r.label}</span>
                  {['day', 'w1', 'm1', 'since'].map((c) => <span key={c} className={`r ${signCls(r[c]?.pct)}`}>{r[c]?.pct == null ? '—' : signPct(r[c].pct)}</span>)}
                </div>
              ))}
            </div>
            {/* NF17, 2026-12-28 weekly check: in the session the S&P row read
                -0.44% while the banner read -0.60%. Both are right: the rows
                here are the index funds (SPY, QQQ, DIA) at the book's own
                10-minute mark, and the banner is the index itself, live. */}
            <div className="pp-asof">
              {markIsLivePrice
                ? `Index rows use the index funds (SPY, QQQ, DIA) priced at ${fmtTimeET(latestNav.created_at)}, the same moment as the portfolio value, so in the session they can differ from the live index in the banner.`
                : 'Index rows use the index funds (SPY, QQQ, DIA), priced at the same moments as the portfolio value.'}
            </div>
            <div className="pp-subhead">MONTHLY RETURNS{monthly.keys.includes(todayMonth) ? ' · * MONTH TO DATE' : ''}</div>
            <div className="pp-months rd-num">
              {monthly.keys.map((k) => {
                const v = monthly.months[k];
                return (
                  <div key={k} className="pp-month" title={`${MN[Number(k.slice(5, 7)) - 1]} ${k.slice(0, 4)}: ${signPct(v, 1)}`}>
                    <div className={`pp-month-v ${signCls(v)}`}>{signPct(v, 1)}</div>
                    <div className="pp-month-track"><div className={`pp-month-bar tm-grow-h ${v >= 0 ? 'is-up' : 'is-down'}`} style={{ height: `${(Math.abs(v) / monthMax) * 50}%` }} /></div>
                    <div className="pp-month-l">{MN[Number(k.slice(5, 7)) - 1].toUpperCase()}{k === todayMonth ? '*' : ''}</div>
                  </div>
                );
              })}
            </div>
            <div className="pp-stats rd-num">
              <div><div className="tm-k">BEST DAY</div><div className={`tm-v ${signCls(ls?.bestDay)}`}>{ls?.bestDay != null ? signPct(ls.bestDay) : '—'}</div></div>
              <div><div className="tm-k">WORST DAY</div><div className={`tm-v ${signCls(ls?.worstDay)}`}>{ls?.worstDay != null ? signPct(ls.worstDay) : '—'}</div></div>
              <div><div className="tm-k">UP DAYS</div><div className="tm-v">{ls?.pctUp != null ? fmtPctPlain(ls.pctUp, 0) : '—'}</div></div>
            </div>
          </section>

          {/* ── row 3: holdings, full width ──────────────────────────── */}
          <section className="tm-panel pp-tile pp-span-12 pp-o-hold rd-rise d4" aria-label="Holdings">
            {head('HOLD', holdTitle)}
            <div className="tm-holdbody pp-hold">
              {err && !book ? (
                <div className="tm-empty">The book could not be loaded. Refresh to retry.</div>
              ) : !book ? (
                <div className="tm-empty">Loading…</div>
              ) : (
                <>
                  <DataTable
                    id="paper-holdings-v3"
                    columns={holdingsColumns}
                    rows={filteredBook}
                    rowKey={(r) => r.symbol}
                    initialSort={{ key: 'dayusd', dir: 'desc' }}
                    summary={query.trim() ? [] : holdSummary}
                    toolbarLeft={
                      <input className="tm-search" type="search" placeholder="Filter holdings…"
                        value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Filter holdings" />
                    }
                  />
                  {query && filteredBook.length === 0 && <div className="tm-empty">No holdings match “{query}”.</div>}
                </>
              )}
            </div>
          </section>

          {/* ── row 4: contributors · risk · exposure ────────────────── */}
          <section className="tm-panel pp-tile pp-span-4 pp-o-attr rd-rise d4" aria-label="Contributors and detractors">
            {head('ATTR', 'CONTRIBUTORS AND DETRACTORS')}
            <div className="pp-tabbar">{tabs(attrTab, setAttrTab, [['day', dayWord], ['since', 'Since start']], 'Period')}</div>
            {attrSet ? (
              <div className="pp-attr">
                {attrList(attrSet.top, 'TOP 5')}
                {attrList(attrSet.bottom, 'BOTTOM 5')}
              </div>
            ) : <div className="tm-empty">{attribution ? 'No day figures in the latest prices yet.' : 'Prints with the first broker prices.'}</div>}
          </section>

          <section className="tm-panel pp-tile pp-span-4 pp-o-risk rd-rise d4" aria-label="Risk">
            {head('RISK')}
            <div className="pp-riskgrid rd-num">
              {riskCells.map(([k, v, s, cls]) => (
                <div key={k} className="pp-riskcell"><div className="tm-k pp-k-wrap">{k.toUpperCase()}</div><div className={`tm-v ${cls}`}>{v}</div><div className="tm-s">{s}</div></div>
              ))}
            </div>
            <div className="pp-limits">
              {nAlerts == null ? <span className="fl">{riskNote || 'Limits are checked after each close.'}</span>
                : nAlerts === 0 ? <><span className="pp-dot is-ok" />All positions within limits</>
                  : (
                    <>
                      <div><span className="pp-dot is-bad" />{nAlerts} {nAlerts === 1 ? 'limit' : 'limits'} breached</div>
                      <ul className="pp-breaches">
                        {alerts.map((a, i) => (
                          <li key={`${a.code}-${a.sym || i}`}>{a.sym ? <button type="button" className="tm-tklink" onClick={() => onOpenTicker && onOpenTicker(a.sym)}>{a.sym}</button> : null}{a.sym ? ' ' : ''}{a.text.replace(new RegExp(`^${a.sym} `), '')}</li>
                        ))}
                      </ul>
                    </>
                  )}
            </div>
          </section>

          <section className="tm-panel pp-tile pp-span-4 pp-o-exp rd-rise d4" aria-label="Exposure">
            {head('EXP')}
            <div className="pp-tabbar">{tabs(expTab, setExpTab, [['sector', 'Sector'], ['style', 'Style tilts'], ['src', 'Where the risk comes from']], 'Exposure view')}</div>
            <div className="pp-invested rd-num">Invested {latestNav ? fmtPctPlain(invested, 1) : '—'} · Cash {latestNav ? fmtUsd(cash) : '—'}</div>
            {expTab === 'sector' && (
              <div className="tm-sectors">
                {bookMeta ? bookMeta.secList.map((sec, i) => (
                  <div key={sec.name} className="tm-sector rd-num">
                    <span className="tm-sector-n">{sec.name}</span>
                    <span className="tm-sector-bar"><span className="tm-sector-fill tm-grow" style={{ width: `${(sec.weight / (bookMeta.secList[0]?.weight || 1)) * 100}%` }} /></span>
                    <span className="tm-sector-v">{fmtPctPlain(secShown[i], 1)} · {sec.n}</span>
                  </div>
                )) : <div className="tm-empty">Loading…</div>}
              </div>
            )}
            {expTab === 'style' && (
              <div className="tm-tilts">
                <div className="tm-tilt pp-tilt-key"><span /><span className="pp-tilt-key-mid"><span>◂ Less than the market</span><span>More ▸</span></span><span /></div>
                {cockpit.factorLoading && FACTOR_ORDER.some((f) => cockpit.factorLoading[f]) ? tiltRows.map((t) => (
                  <div key={t.f} className="tm-tilt rd-num">
                    <span className="tm-tilt-n"><Term tip={RISK_TIPS[t.f]} placement="bottom" wide labelOpacity={0.95}>{t.name}</Term></span>
                    <span className="tm-tilt-bar" aria-hidden="true"><span className="tm-tilt-mid" />{t.a != null && <span className={`tm-tilt-fill tm-grow ${t.a >= 0 ? 'is-pos' : 'is-neg'}`} style={{ left: `${t.left}%`, width: `${t.w}%` }} />}</span>
                    <span className={`tm-tilt-v ${t.a == null ? 'fl' : t.a >= 0 ? 'is-amber' : 'is-slate'}`}>{t.a == null ? '—' : `${t.a >= 0 ? '+' : '−'}${Math.abs(t.a).toFixed(2)}`}</span>
                  </div>
                )) : <div className="tm-empty">{cockpit.status === 'loading' ? 'Loading…' : 'Style tilts print with the next monthly scoring.'}</div>}
              </div>
            )}
            {expTab === 'src' && (
              <div className="tm-src">
                {srcRows ? srcRows.map(([n, v, k]) => (
                  <div key={k} className="tm-srcrow rd-num">
                    <div className="tm-srchead"><span><Term tip={RISK_TIPS[k]} placement="bottom" wide labelOpacity={0.95}>{n}</Term></span><b>{fmtPctPlain(v, 1)}</b></div>
                    <div className="tm-srcbar"><div className="tm-srcfill tm-grow" style={{ width: `${Math.max(0, Math.min(100, v * 100))}%` }} /></div>
                  </div>
                )) : <div className="tm-empty">{riskNote || needsDays(250)}</div>}
              </div>
            )}
          </section>

          {/* ── row 5: shock scenarios · backtest ────────────────────── */}
          <section className="tm-panel pp-tile pp-span-6 pp-o-shock rd-rise d5" aria-label="Shock scenarios">
            {head('SHOCK', 'IF IT HAPPENED AGAIN')}
            {shockRows ? (
              <div className="rd-num">
                <div className="tm-cols pp-tbl4"><span>SCENARIO</span><span className="r">S&amp;P 500</span><span className="r">BOOK, NO BRAKE</span><span className="r">BOOK, WITH BRAKE</span></div>
                {shockRows.map((e) => (
                  <div key={e.k} className="tm-row pp-tbl4">
                    <span className="pp-wrap">{e.n}</span>
                    <span className="r fl">{e.a == null ? '—' : fmtPct(e.a, 1)}</span>
                    <span className="r fl">{e.b == null ? '—' : fmtPct(e.b, 1)}</span>
                    <span className={`r tm-strong ${e.c == null ? 'fl' : e.c < 0 ? 'down' : ''}`}>{e.c == null ? <span title="No brake history for this episode">n/a</span> : fmtPct(e.c, 1)}</span>
                  </div>
                ))}
              </div>
            ) : <div className="tm-empty">{riskNote || needsDays(250)}</div>}
          </section>

          <section className="tm-panel pp-tile pp-span-6 pp-o-bt rd-rise d5" aria-label="Backtest">
            {head('BT', 'MODEL HISTORY, FEB 2017 TO AUG 2026')}
            <div className="rd-num">
              <div className="tm-cols pp-tbl3"><span>PER YEAR</span><span className="r">BOOK</span><span className="r">S&amp;P 500</span></div>
              {btRows.map(([k, label, a, b]) => (
                <div key={k} className="tm-row pp-tbl3">
                  <span className="pp-wrap">{label}</span>
                  <span className="r tm-strong">{a}</span>
                  <span className="r fl">{b}</span>
                </div>
              ))}
            </div>
            <div className="pp-asof">Simulated history, not the live book.</div>
          </section>
        </div>
      </main>
    </div>
  );
}
