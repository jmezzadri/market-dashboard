/* Methodology — the site's reference page: the rules each page runs on and
   where its numbers come from. Facts only (Joe 2026-12-19: "Facts only about
   the site"): no history, no narrative. Sections follow the nav: 01 Home,
   02 Macro + the Engine, 03 Paper (#portfolio), 04 Watchlist, 05 Data
   (#freshness, #sources). Only what a page shows is described. Old anchors are kept. Every
   figure here is written from the production code; backtest figures are
   quoted verbatim from paper_portfolio/QUALITY_TREND_V3.md and the brake study. */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import useIndicators from '../lib/useIndicators';
import { PAGE_NAME } from '../chrome/siteNav';
import { externalSources } from '../lib/vendors';
import { VENDOR_MONTHLY_COST } from '../../hooks/useDataHealth';
import FreshnessChip from '../components/FreshnessChip';
import '../styles/cream-system.css';
import useEngineRegime from '../lib/useEngineRegime';
import '../styles/methodology-v12.css';
// v13 last — it overrides the page's own v12 stylesheet.
import '../styles/v13.css';
import '../styles/pages-v13.css';

/* TOC = the site's pages, one entry per nav page, EXACTLY as named in
   chrome/siteNav.js — Joe 2026-07-28. The Engine folds into
   Macro (that's the page it lives on); freshness + sources fold into Data.
   #engine / #freshness / #sources stay as in-page anchors for deep links. */
const SECTIONS = [
  ['home',      PAGE_NAME.home],
  ['macro',     PAGE_NAME.macro],
  ['portfolio', PAGE_NAME.paper],
  ['watchlist', PAGE_NAME.watchlist],
  ['data',      PAGE_NAME.data],
];

/* The vendor table is DERIVED from the data manifest (single source of truth)
   at runtime, so it can never drift. */
/* Values = the nav's current page names. 'indicators' folds into Macro (the
   standalone All Indicators page was retired 2026-07-07; Macro is the
   indicator inventory surface). */
const TAB_LABEL = { home: PAGE_NAME.home, overview: PAGE_NAME.macro,
  indicators: PAGE_NAME.macro, macro: PAGE_NAME.macro, 'asset-tilt': PAGE_NAME.macro,
  readme: PAGE_NAME.methodology, methodology: PAGE_NAME.methodology,
  scanner: 'Scanner', paper: PAGE_NAME.paper, portfolio: PAGE_NAME.paper,
  portopps: 'Scanner', ticker: 'Ticker Detail', data: PAGE_NAME.data, admin: PAGE_NAME.data,
  watchlist: PAGE_NAME.watchlist, email: 'Email' };
const CAT_LABEL = { indicator: 'Indicators', market: 'Market data', equity: 'Equity data',
  portfolio: 'Portfolio', news: 'News', options: 'Options data',
  commentary: 'Commentary', ops: 'Operations' };

function fmtPct(v, digits = 2) {
  if (v == null || !Number.isFinite(v)) return '—';
  return `${(v).toFixed(digits)}%`;
}
function fmtPctSigned(v, digits = 2) {
  if (v == null || !Number.isFinite(v)) return '—';
  const s = (v * 100).toFixed(digits);
  return `${s}%`;
}

/* Reveal -- scroll-reveal wrapper, same pattern as HomePage / MacroPage /
   the v12 page system. Replays in BOTH directions; state lives in React
   so data-poll re-renders preserve the revealed class. Hero only on this
   page: the reading sections and TOC render statically so hash deep-links
   (#engine etc.) land on settled, unblurred text. */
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

export default function MethodologyPage() {
  const { active } = useIndicators();
  const liveIndicatorCount = active.length || '—';
  // The Engine's current lines (2026-11-17) — the formula below once printed
  // fixed +32 / -11 while the Engine called the regime on its own rolling lines.
  const { stressThresholds: ST, yieldThresholds: YT } = useEngineRegime();
  const sgn = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');

  const [backtest, setBacktest] = useState(null);
  const [manifest, setManifest] = useState(null);
  const [activeId, setActiveId] = useState(SECTIONS[0][0]);

  // Vendor table derived from the manifest (single source of truth) — never hardcoded.
  /* One row per outside source, grouped exactly as the Data page groups them
     (lib/vendors.js), so the two pages count the same 23-odd sources and name
     them the same way (2026-12-07: this table listed the manifest's raw vendor
     strings — about fifty rows, a "TBD" placeholder and in-house jobs among
     them). Cost reads the same table as the Data page's source tiles. */
  const vendorRows = useMemo(() => {
    const PAGES = new Set(Object.values(PAGE_NAME));
    return externalSources(manifest?.elements || []).map(({ vendor, members }) => {
      const cats = new Set();
      const tabs = new Set();
      let cost = VENDOR_MONTHLY_COST[vendor] || null;
      for (const e of members) {
        if (e.category) cats.add(CAT_LABEL[e.category] || e.category);
        (e.consumer_surfaces || []).forEach((su) => {
          const t = su && su.tab ? (TAB_LABEL[su.tab] || su.tab) : null;
          if (t && (PAGES.has(t) || t === TAB_LABEL.ticker)) tabs.add(t);
        });
        if (!cost && Number(e.monthly_cost_usd) > 0) cost = `$${e.monthly_cost_usd}`;
      }
      return [vendor, [...cats].join(', ') || '—', cost || 'Free', [...tabs].sort().join(', ') || 'Behind the scenes', members.length];
    });
  }, [manifest]);

  useEffect(() => {
    let cancelled = false;
    fetch('/macrotilt_engine_backtest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (!cancelled) setBacktest(j); })
      .catch(() => {});
    fetch('/data_manifest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (!cancelled) setManifest(j); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  /* A link to a section (/methodology#paper) lands on it. 2026-12-21 weekly
     check ("auto-scroll cutting off content"): a smooth scroll started while
     the page was still filling in and ran to the bottom of the page, so
     /methodology#macro opened on the Data section. The jump is now instant,
     and for the first few seconds, while tables and figures load above it,
     the section is held at the top — until the reader scrolls themselves. */
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash?.slice(1) || '');
    if (!hash) return undefined;
    let userMoved = false;
    const stopOnUser = () => { userMoved = true; };
    const align = () => {
      if (userMoved) return;
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    window.addEventListener('wheel', stopOnUser, { passive: true });
    window.addEventListener('touchmove', stopOnUser, { passive: true });
    window.addEventListener('keydown', stopOnUser);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => requestAnimationFrame(align)) : null;
    ro?.observe(document.body);
    requestAnimationFrame(align);
    const stop = setTimeout(() => ro?.disconnect(), 4000);
    return () => {
      clearTimeout(stop); ro?.disconnect();
      window.removeEventListener('wheel', stopOnUser);
      window.removeEventListener('touchmove', stopOnUser);
      window.removeEventListener('keydown', stopOnUser);
    };
  }, []);

  // Scroll-spy: highlight the left-rail link for whichever section is in view.
  useEffect(() => {
    const ids = SECTIONS.map(([id]) => id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio);
          else visible.delete(e.target.id);
        });
        let best = null;
        for (const id of ids) {
          if (visible.has(id)) { best = id; break; }
        }
        if (best) setActiveId(best);
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: [0, 0.1, 0.5, 1] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Engine stats read the LIVE engine series ("Regime + Defensive Sleeve"),
  // not the retired sector-allocation overlay (validation.asset_tilt).
  const eng = backtest?.validation?.engine;
  const spy = backtest?.validation?.spy;
  const nWeeks = backtest?.validation?.n_weeks;
  // Backtest values render em-dash when the backtest file fails to load —
  // never a hardcoded number.
  const cagrEngine = eng ? fmtPct(eng.cagr, 2) : '—';
  const cagrSpy   = spy ? fmtPct(spy.cagr, 2) : '—';
  const sharpeEng = eng ? eng.sharpe.toFixed(2) : '—';
  const sharpeSpy = spy ? spy.sharpe.toFixed(2) : '—';
  const ddEng     = eng ? fmtPctSigned(eng.max_drawdown, 1) : '—';
  const ddSpy     = spy ? fmtPctSigned(spy.max_drawdown, 1) : '—';
  const validatedWeeks = nWeeks ? nWeeks.toLocaleString() : '—';
  // "1986-2026 validated (locked …)" → just the year range for clean prose.
  const validatedRange = (backtest?.calibration_label || '').split(' validated')[0] || '—';

  const sectionsLiteral  = SECTIONS.length;

  return (
    <div className="home-v12 v13 methodology-v12">
      <div className="meth-hero wrap">
        <Reveal className="eyebrow2"><span className="dot" />Methodology</Reveal>
        <Reveal as="h1" className="meth-h1">How MacroTilt <i>actually</i> works.</Reveal>
        <Reveal as="p" className="sub">
          {sectionsLiteral} sections, one per page. The rules each page runs on, and where its numbers come from.
        </Reveal>
      </div>

      <section className="wrap meth-main">
       <div className="me-layout">
        <nav className="me-toc me-rail" aria-label="Sections on this page">
          <div className="mt-eyebrow">Sections</div>
          <ol>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeId === id ? 'is-active' : undefined}
                  aria-current={activeId === id ? 'true' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="me-content">
        {/* 01 — Macro + the Engine */}
        {/* 01 — Home */}
        <article id="home" className="me-section">
          <div className="me-num">01</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.home}</div>
            <h2 className="me-h2">Three tiles · the brief, the Engine, the week&rsquo;s data</h2>
            <p className="me-body-p">
              <b>Brief tile.</b> The newest edition of the brief: headline, summary and top stories. &ldquo;Read the
              full brief&rdquo; opens the whole edition.
            </p>
            <p className="me-body-p">
              <b>The brief.</b> <b>Morning Brief</b>: written about 5:00–5:45 AM ET each trading day, stamped
              with its time; levels inside it are as of that time. <b>Midday Update</b> (about 11:40 AM): only
              when the 11:30 check fires — a CPI, jobs or FOMC day, or the day after a US election; a tier-1
              release more than one standard deviation from consensus; the S&amp;P 500 &plusmn;1.0%; the VIX
              +15% or at 30+; the 10-year &plusmn;10bp; the MOVE +8 points; Brent &plusmn;4%; the dollar index
              &plusmn;0.75%; a top-50 company&rsquo;s pre-market report moving it 5%+; or an ECB, Bank of England
              or Bank of Japan decision off consensus. <b>Market Close</b> (about 6:45 PM): includes a line on
              what the morning said and what happened.
            </p>
            <p className="me-body-p">
              <b>Brief news sources.</b> Publishers&rsquo; public headline feeds (CNBC, MarketWatch,
              investingLive, Seeking Alpha, Benzinga, OilPrice, PR Newswire earnings releases) and the Fed, ECB,
              Bank of England and Bureau of Labor Statistics. A headline without a stated publish time is not
              used; every quoted level carries its time.
            </p>
            <p className="me-body-p">
              <b>Engine tile.</b> Today&rsquo;s regime, the MOVE reading against its lines and the 3-month change
              in the 10-year yield. Rules under The Engine in the Macro Landscape section.
            </p>
            <p className="me-body-p">
              <b>Week&rsquo;s data tile.</b> The next scheduled US releases, up to five days; market-moving
              releases are dotted. &ldquo;All releases&rdquo; opens the full calendar; any release opens its
              history.
            </p>
            <p className="me-body-p">
              <b>Release calendar.</b> A release reads <b>released</b> once its scheduled New York time passes.
              The actual figure shows only when FRED&rsquo;s vintage history shows it was first published that
              day; a central-bank decision only as read from the bank&rsquo;s own statement (Fed FOMC statement,
              ECB monetary policy decisions, Bank of England Monetary Policy Summary, Bank of Japan statement).
              Fed minutes are dated by the Board&rsquo;s standing policy &mdash; 2:00 PM ET three weeks after
              the decision, moved to the next business day on a federal holiday &mdash; because the Board posts a
              release date only once the minutes are out. No consensus figures (no free source).
            </p>
          </div>
        </article>

        <article id="macro" className="me-section">
          <div className="me-num">02</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.macro}</div>
            <h2 className="me-h2">Six categories · {liveIndicatorCount} indicators</h2>
            <p className="me-body-p">
              <b>Categories.</b> Rates, Credit, Equities, Commodities, FX, and Financial Conditions &amp;
              Economy. Each indicator is tagged Lead, Coincident or Lag.
            </p>
            <p className="me-body-p">
              <b>State.</b> Calm, Elevated or Extreme, from today&rsquo;s percentile in the indicator&rsquo;s
              trailing 3 years. High-warns: Elevated at the 75th, Extreme at the 85th. Low-warns: Elevated at
              the 25th, Extreme at the 15th. Two-sided: both ends. The chart shades the same zones. Exceptions:
              the New York Fed corporate bond distress index is ranked against its full history since 2005;
              the 3-month SOFR futures rate against its full stored history, from December 2024.
            </p>
            <p className="me-body-p">
              <b>Summary strip.</b> For each category: how many gauges (indicators plus positioning rows) are
              stretched (Extreme), how many elevated, and how many indicators printed a big move. The hot spot
              is the category with the highest share stretched plus half the share elevated; none when nothing
              is stretched.
            </p>
            <p className="me-body-p">
              <b>Panel rows.</b> Last reading, one-step change, and the 3-year percentile (0 lowest, 100
              highest) as a bar and a number coloured by the row&rsquo;s state: red Extreme, amber Elevated,
              green Calm. Each panel is headed by its code alone: RTS (Rates), CRD (Credit), EQ (Equities),
              CMD (Commodities), FX and ECON (Financial Conditions &amp; Economy). Hovering a row names the end
              of the range read against the indicator&rsquo;s definition (a wide HY OAS reads CHEAP; a low HY
              vs IG Ratio reads RISK-ON); the detail chart prints the same word.
            </p>
            <p className="me-body-p">
              <b>Positioning rows.</b> Speculators&rsquo; net position from the CFTC, LONG or SHORT with its
              size as a share of open interest, always in the market&rsquo;s main contract (the E-mini for the
              S&amp;P 500, Nasdaq 100 and Russell 2000, never the micro contracts) (Credit: primary dealers&rsquo; net bond inventory in $bn from
              the New York Fed), and that net&rsquo;s percentile in its own 3 years, coloured the same way (red in the
              outer 10%, amber in the outer 25%, green otherwise). Clicking a row opens its
              chart. On a phone, one panel is open at a time.
            </p>
            <div className="me-formula" data-mono="code">
              state(today) = bin(percentile_3y(value); high-warns [75, 85] · low-warns [25, 15] · two-sided both ends)<br />
              big_move     = |Δ| ÷ median(|Δ|, trailing 60 obs) ≥ 90th percentile of the same ratio over 3 years<br />
              hot_spot     = argmax over categories of (stretched + 0.5 · elevated) / gauges, if stretched &gt; 0
            </div>

            <div className="mt-eyebrow" id="engine" style={{ marginTop: 'var(--sp-34)', scrollMarginTop: 120 }}>The Engine</div>
            <h2 className="me-h2">Two axes set the regime · stress &amp; yield</h2>
            <p className="me-body-p">
              <b>Stress axis.</b> The MOVE Index (bond-market volatility) sets the equity weight.{' '}
              <b>Yield axis.</b> The 3-month change in the 10-year Treasury yield sets what fills the
              defensive bucket. It does not change the equity weight.
            </p>
            <div className="me-formula" data-mono="code">
              stress_zone   = MOVE &lt; {ST.watch} → Risk On · {ST.watch} ≤ MOVE &lt; {ST.riskOff} → Watch · MOVE ≥ {ST.riskOff} → Risk Off<br />
              entry_filter  = a de-risk starts only after 2 consecutive Fridays at or above {ST.watch};
              the return to full equity is immediate<br />
              equity_pct    = Risk On 100% · Watch 80% · Risk Off 50%<br />
              yield_regime  = 3M Δ 10y ≥ {sgn(YT.inflBp)} bp → Inflationary · ≤ {sgn(YT.deflBp)} bp → Deflationary · else Neutral<br />
              lines         = 75th / 85th (MOVE) and 70th / 30th (3M Δ 10y) percentiles of five years of Friday readings, re-set weekly — today&rsquo;s values shown<br />
              defensive_mix = Inflationary 50% cash / 30% gold / 20% short Treasuries ·
              Deflationary 25% cash / 25% gold / 50% long Treasuries ·
              Neutral 50% cash / 25% gold / 25% long Treasuries
            </div>
            <p className="me-body-p">
              <b>Backtest, {validatedRange}, {validatedWeeks} weeks.</b> Return per year {cagrEngine} vs SPY{' '}
              {cagrSpy}; Sharpe {sharpeEng} vs {sharpeSpy}; max drawdown {ddEng} vs {ddSpy}. The Macro
              Landscape page charts every de-risked stretch against the S&amp;P 500.{' '}
              <FreshnessChip elementId="indicator-move-daily" variant="dot" />
            </p>
          </div>
        </article>


        {/* 03 — Paper · Quality Trend */}
        <article id="portfolio" className="me-section">
          <div className="me-num">03</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.paper}</div>
            <h2 className="me-h2">One paper book · Quality Trend</h2>
            <p className="me-body-p">
              <b>Account.</b> A $1,000,000 paper account at the broker, live since September 1, 2026. Fully
              automatic: no manual trades, no imports.
            </p>
            <p className="me-body-p">
              <b>Eligibility.</b> Average $100 million or more traded a day; price $5 or more; annualised
              volatility under 70%; traded on at least 95% of days; an operating company with SEC filings
              (ETFs, trusts and funds never qualify). Company figures enter on the date they were filed with
              the SEC, not the period they cover.
            </p>
            <p className="me-body-p">
              <b>Score.</b> Each input is ranked across all eligible companies and the ranks are added with
              these weights: 12-month return, skipping the latest month (45); 6-month return, skipping the
              latest month (30); share of the last six months spent above its own six-month average (15);
              worst peak-to-trough fall over the past year, deeper fall ranks higher (10); gross profit ÷ total
              assets (15); operating cash flow ÷ total assets (10); change in share count over a year, falling
              share count ranks higher (20).
            </p>
            <p className="me-body-p">
              <b>Insider bonus.</b> Up to 20 more points for open-market purchases by officers or directors in
              the last 180 days. Large holders who are not officers or directors, pre-scheduled trading plans,
              grants and option exercises do not count. Ranked by the purchase as a share of the insider&rsquo;s existing stake; purchases
              over $250,000 count half; each extra insider adds 25%, up to three. No purchases means no bonus,
              never a penalty.
            </p>
            <p className="me-body-p">
              <b>Book.</b> The top 20 scores at 5% each, long only, no leverage. Rebalanced on the first trading
              day of each month with orders at the open. A holding is kept until it falls out of the top 25% of
              the ranking. No selling between rebalances except by the crash brake.
            </p>
            <p className="me-body-p">
              <b>Crash brake.</b> After each close, the MOVE Index is ranked against every day of its last five
              years (0 calmest, 1 most stressed). Above 0.95 on two closes in a row: sell everything at the next
              open and hold cash. Below 0.80: buy the whole book back at the next open. While on, the monthly
              rebalance scores the book but buys nothing. Missing data: no action. When the brake holds the book in
              cash, the page says so.
            </p>
            <p className="me-body-p">
              <b>Backtest.</b> Feb 2017 – Aug 2026, 14,632 US companies including 2,011 delisted, 40 names, no
              brake, month-end marks: 21.2% a year vs 15.3% for the S&amp;P 500; Sharpe 0.97 vs 0.82; worst
              drawdown −19.3% vs −23.9%; worst year −6.7% vs −18.2%. The live 20-name book with the brake, daily
              marks, Feb 2017 – Sep 2026: 23.7% a year, Sharpe 1.00, worst fall −26.7%, vs the S&amp;P 500&rsquo;s
              15.2%, 0.75 and −33.8%.
            </p>
            <p className="me-body-p">
              <b>Data.</b> Prices: Alpaca&rsquo;s full-market daily history, delisted companies included.
              Company figures: SEC filings, by filing date. Insider purchases: SEC insider filings. Fills and
              account marks: the paper broker&rsquo;s records, recorded after each close.
            </p>

            <h3 className="me-h3">What the page shows</h3>
            <p className="me-body-p">
              <b>Price stamp.</b> One line at the top of the page. During market hours: <i>live prices</i>, the
              broker&rsquo;s marks synced every 10 minutes, with the time of the last sync (more than 15 minutes
              old reads <i>prices at</i> that time and says the update is late). After the bell, before the
              after-close snapshot: <i>prices at 3:50 PM ET</i>. After the snapshot: <i>closing prices</i> with the
              day — the snapshot marks every holding, and the S&amp;P 500, Nasdaq 100 and Dow lines, at the
              official 4:00 PM close, and the book value is cash plus those holdings. If any holding&rsquo;s close
              is missing, the snapshot keeps the broker&rsquo;s marks of that moment and reads <i>after-hours
              prices</i> with its time. During the session the book value is likewise cash plus the holdings
              at the same sync.
            </p>
            <p className="me-body-p">
              <b>Key numbers.</b> Book value: account equity at the latest mark. Day P&amp;L: the sum of each
              position&rsquo;s change since the prior official close; its percentage is that sum over equity
              minus the sum. Since start: equity over $1,000,000. vs S&amp;P since start: the book&rsquo;s
              since-start return minus the S&amp;P 500 fund&rsquo;s, in percentage points. Live max drawdown:
              the deepest fall of the account from its own high, on daily marks, since its first day holding
              stock. Volatility: standard deviation of daily returns × √252. Beta: one-year beta to the S&amp;P
              500 fund.
            </p>
            <p className="me-body-p">
              <b>Performance chart.</b> The book against the S&amp;P 500, Nasdaq 100 and Dow, measured on SPY,
              QQQ and DIA at the official daily close with their dividends added back on each ex-dividend date
              (the book is paid its own stocks&rsquo; dividends, so its benchmarks are too); each line can be switched off. Windows: 1W and 1M start
              at the last close on or before seven days or one calendar month back (from a month-end, the
              previous month-end: Dec 31 looks back to Nov 30); 3M three months; YTD the
              last close of the prior year (or the start, in the first year); Since start the close before the
              book&rsquo;s first day. Every line is set to 100 at the window&rsquo;s first close.
            </p>
            <p className="me-body-p">
              <b>Returns table.</b> Day, 1W, 1M and Since start for the same four lines, on the chart&rsquo;s
              window starts. An index&rsquo;s Day is its latest close (or latest snapshot price before the
              official close loads) over the prior official close. The index rows are the index funds (SPY, QQQ,
              DIA) priced at the same moments as the portfolio value, so in the session they trail the live index in the banner by up to
              ten minutes; a note under the table says so. QQQ tracks the Nasdaq-100, not the Nasdaq
              Composite. Below it: one bar per month since the first day holding stock (current month marked *,
              month to date), drawn from a zero line across the middle: gains up, losses down, height in proportion
              to the return, scaled to the largest month; best day, worst day and share of up days.
            </p>
            <p className="me-body-p">
              <b>Holdings table.</b> This month&rsquo;s list plus anything still held that is not on it. Day %
              and Day P&amp;L: the broker&rsquo;s change since the prior close. Total P&amp;L: since purchase, at
              the broker&rsquo;s average cost. Days held: calendar days since the start of the name&rsquo;s
              current run in the book (a sale and later re-buy starts a new run). 1-yr return: latest price
              against the last close on or before the same date one year before the date of that price (the
              same rule as the stock page and the Watchlist), dividends not included. A Cash row (cash at the latest mark and its share of the book) sits above the Total row, so the Total value equals the book value at the top of the page. Day P&amp;L totals add the positions. A <i>Gains on stocks sold</i> row (<i>Losses</i> when negative) carries the profit or loss already
              banked on stocks sold at earlier rebalances, so the Total P&amp;L total is the book&rsquo;s gain since
              it started and the Total P&amp;L % total equals <i>Since start</i> at the top of the page. Sorted by
              Day P&amp;L to start; more columns under &ldquo;Columns&rdquo;. A name not yet filled reads{' '}
              <i>not yet bought</i>.
            </p>
            <p className="me-body-p">
              <b>P/R column.</b> Shown only when signed in, and only to you: your own mark for each holding,
              P, R or TBD, saved to your sign-in. Click a mark to change it. A holding you have not marked reads
              TBD. Not shown when signed out.
            </p>
            <p className="me-body-p">
              <b>Risk measures.</b> Computed after each close at that close&rsquo;s weights from one year of
              daily closes, and again the next morning once the close loads; shown with the date of the close
              they include. A name needs a full year of prices. Risk share: each holding&rsquo;s contribution to
              book volatility (shares sum to 100%; over twice its weight is flagged). Largest single risk: the
              holding with the largest risk share. Where the risk comes from: market share from a regression on
              the S&amp;P 500 fund; style share from the remainder regressed on five style funds (momentum,
              quality, buybacks, small cap, value) minus the market; the rest is stock-specific. Style tilts:
              each style as a z-score against the 500 largest US stocks (trimmed at the 2.5th and 97.5th
              percentiles), the book&rsquo;s weighted score minus the baseline&rsquo;s, rebuilt monthly. 10-day
              99% Value at Risk is stored, not shown.
            </p>
            <p className="me-body-p">
              <b>Contributors and detractors.</b> The top 5 and bottom 5 holdings by contribution to the book,
              in dollars and in basis points of equity, for the latest day or since start.
            </p>
            <p className="me-body-p">
              <b>Risk tile.</b> Volatility; beta to the S&amp;P 500 over the past year; tracking error (standard
              deviation of the book&rsquo;s daily return minus the S&amp;P 500 fund&rsquo;s, &times; &radic;252);
              live max drawdown; off peak (how far the book is below its own high); largest single risk.
            </p>
            <p className="me-body-p">
              <b>Limits.</b> Checked after each close: risk share, weight drift, drawdown, liquidity and
              borrowing (holdings above 105% of account value). The Risk tile reads &ldquo;All positions within
              limits&rdquo;, or counts and lists each breach.
            </p>
            <p className="me-body-p">
              <b>Exposure tile.</b> Invested share and cash at the latest mark; sector weights; style tilts;
              where the risk comes from.
            </p>
            <p className="me-body-p">
              <b>Shock scenarios.</b> The S&amp;P 500 fund&rsquo;s actual peak-to-trough fall in 2000–02,
              2008–09, 2020 and 2022, shown three ways: the index; the book at its one-year beta with no brake;
              and the book at that beta with the brake replayed day by day (MOVE history starts November 2002,
              so 2000–02 has no brake figure). VIX to 40 uses the fund&rsquo;s measured sensitivity to the VIX
              since 2006, with no brake figure. Projections at today&rsquo;s beta, not a backtest of today&rsquo;s
              names.
            </p>
            <p className="me-body-p">
              <b>Backtest table.</b> The 40-name model history from the Backtest line above against the S&amp;P
              500: return per year, volatility, Sharpe ratio, Sortino ratio (return over downside volatility
              only), max drawdown and worst year.
            </p>
            <div className="me-formula" data-mono="code">
              eligible = $100M+ daily dollar volume · price ≥ $5 · volatility ≤ 70% · operating company with SEC filings<br />
              score    = 0.45·mom12 + 0.30·mom6 + 0.15·trend + 0.10·drawdown (deeper ranks higher) + 0.15·gross_profit/assets + 0.10·cash_flow/assets + 0.20·buyback (all cross-sectional ranks)<br />
              insider  = + up to 0.20 · officers/directors · open-market, no 10b5-1 · purchase ÷ existing stake · buys &gt; $250k half weight · never a penalty<br />
              book     = top 20 · equal weight · monthly rebalance at the open · hold until out of the top 25%<br />
              brake    = after each close · MOVE rank vs its last 5 years · &gt; 0.95 two closes running → all cash · &lt; 0.80 → all back in<br />
              cockpit  = 1y daily closes at today's weights · VaR₁₀ = −quantile₀.₀₁(daily return)·√10 · risk share = w·(Σw)/σ² · market = β²σ²ₘ/σ² · style = residual explained by (MTUM, QUAL, PKW, IWM, VLUE) − SPY · shocks = β × SPY peak-to-trough, with and without the brake
            </div>
          </div>
        </article>

        {/* 04 — Watchlist */}
        <article id="watchlist" className="me-section">
          <div className="me-num">04</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.watchlist}</div>
            <h2 className="me-h2">Your own lists, and where every column comes from</h2>
            <p className="me-body-p">
              <b>Lists.</b> Saved to your sign-in and private to you: lists, notes, tags, column layout and
              views appear on any device. Up to 200 stocks a list. A stock is saved with its latest close when
              added; <b>Price when added</b> and <b>Since added</b> measure from it.
            </p>
            <p className="me-body-p">
              <b>Prices.</b> Closing prices, not live quotes, from one stored record per stock rebuilt after
              each close and again the next morning. On the evening of a session, each stock is carried forward
              to that day&rsquo;s own close (the same one its stock page shows): Last close, Day and volume are
              that session&rsquo;s; returns, market cap and dividend yield are re-priced at it; the 52-week high
              and low widen if it set one. The page names the close it shows. A stock with no price on the
              latest close shows dashes.
            </p>

            <h3 className="me-h3" id="watchlist-columns" style={{ scrollMarginTop: 120 }}>
              How each column is measured
            </h3>
            <p className="me-body-p">
              <b>Returns.</b> Day: last close vs the close before. 1 week, 1 month, 3 months, 1 year: price
              change since the last close on or before the same date that far back (calendar spans; stock pages
              use the same rule). YTD: from the last close of the previous year. Price change only, dividends
              not included. A change that rounds to zero prints 0.0% in neither colour.
            </p>
            <p className="me-body-p">
              <b>Technicals.</b> 52-week high and low: highest and lowest price in the last 252 trading days,
              with the last close&rsquo;s distance from each; needs 200 trading days on file (a stock listed less
              than a year ago is measured since its listing). vs 50-day and vs 200-day avg: last close vs the
              average close. Volume vs avg: last day&rsquo;s volume over the 63-day average. Daily $ volume:
              average dollars traded per day over 63 days.
            </p>
            <p className="me-body-p">
              <b>Dividends.</b> Next ex-dividend: the earliest declared ex-date from today (<i>not declared</i>{' '}
              or <i>no dividend</i> otherwise). Dividend yield: latest regular cash dividend × declared payments
              per year (or the last twelve months of regular dividends) ÷ last close; none if the last regular
              dividend is over 400 days old.
            </p>
            <p className="me-body-p">
              <b>Short interest.</b> Share of the freely traded shares sold short and days to cover, from the
              latest twice-monthly exchange report.
            </p>
            <p className="me-body-p">
              <b>Insiders.</b> Insider buying: dollar value of open-market purchases by officers, directors and
              large holders in the last 90 days. Insider buyers: number of different buyers. Grants, exercises
              and sales are not counted.
            </p>
            <p className="me-body-p">
              <b>{PAGE_NAME.paper} columns.</b> 1-yr trend, Profitability, Buybacks and Style use the{' '}
              {PAGE_NAME.paper} formulas, measured monthly at the book&rsquo;s scoring run for every US common
              stock with a full year of prices; a stock in the book shows the book&rsquo;s stored figures.
              Style: the strongest of momentum, quality, buybacks, small size or value against the 500 largest
              US stocks, or &ldquo;None dominant&rdquo;. In Paper Portfolio: the holding&rsquo;s market value
              over book equity at the latest close. Funds have no style figures.
            </p>
            <p className="me-body-p">
              <b>Company.</b> Market cap: listed share count × the last close in the row. Industry: from the
              same listing record. Blank for funds and uncovered companies.
            </p>
            <p className="me-body-p">
              <b>Earnings.</b> Next earnings: the earliest expected report date in the next three months from a
              public earnings calendar, read daily, with before-open or after-close where given. Dates several
              weeks out are estimates and can move. None in three months reads <i>not announced</i>. Days to
              earnings: calendar days from today. No analyst ratings or price targets (no licensed source).
            </p>

            <h3 className="me-h3">Stock pages</h3>
            <p className="me-body-p">
              <b>Headlines.</b> Public news searched by symbol, keeping only stories that print the symbol
              itself or name the company; option-contract quote pages and other companies sharing the letters
              are dropped. When the symbol search leaves fewer than three stories, the company name (without
              &ldquo;&amp; Company&rdquo;) is searched too and the two lists are merged.
            </p>
            <p className="me-body-p">
              <b>Price chart.</b> Green when the window (1M, 3M, 6M, 1Y, 5Y, Max or custom) ends higher than it
              starts, red when lower. The last session&rsquo;s change is printed beside the price.
            </p>
            <p className="me-body-p">
              <b>Performance.</b> 1 week, 1 month, 3 months, YTD and 1 year, price change only, on the same
              calendar spans as the Watchlist, with an S&amp;P column and the difference on every stock page, SPY&rsquo;s
              own included (there the difference is the dividends the fund paid). The S&amp;P column is the S&amp;P 500 index itself over the same
              dates (the closes the market tape shows), not the SPY fund, whose price falls by its dividend on
              each ex-date; during the session today&rsquo;s S&amp;P point moves with SPY&rsquo;s live price.
            </p>
            <p className="me-body-p">
              <b>Live price stamp.</b> In the session the line under a stock&rsquo;s live price carries the time of
              its last trade (&ldquo;live 10:02 am&rdquo;), or <b>delayed</b> with that time when the quote trails
              the clock by more than three minutes &mdash; the same rule as the price strip. The open, range and
              volume boxes beside it are the last finished session&rsquo;s and are labelled with its date. The
              dot at the top of the page grades the daily price history (closing prices), not the live price.
            </p>
            <p className="me-body-p">
              <b>Line under the price.</b> While the market is closed: the latest trade since the last close,
              labelled pre-market, after hours or last trade of the session, with its change. A quote older
              than the close shown is left out. Volumes are whole shares. The volume figure at the top and the
              Technicals row <i>Volume vs 30d avg</i> use the same two numbers: the last finished session&rsquo;s
              volume and the average of the 30 sessions before it.
            </p>
            <p className="me-body-p">
              <b>Company names.</b> The registered name without share class or legal suffix, in ordinary
              capitals, keeping the company&rsquo;s own spelling (RingCentral, HubSpot). &ldquo;Exchange-Traded
              Fund&rdquo; is written ETF; &ldquo;American Depositary Shares&rdquo; is dropped.
            </p>

            <h3 className="me-h3" id="watchlist-table" style={{ scrollMarginTop: 120 }}>
              Sorting, ordering and views
            </h3>
            <p className="me-body-p">
              Click a heading to sort; Shift-click to add a second and third sort. With no sort, rows are in
              your own order and can be dragged. Columns can be shown, hidden, moved and resized; double-click a
              column edge or <b>Fit all</b> to fit contents. A view saves columns and sort and applies to every
              list. Group by industry or your own tags. The summary line is a plain average, not weighted.
            </p>
          </div>
        </article>

        {/* 05 — Data (#freshness / #sources anchors kept for deep links) */}
        <article id="data" className="me-section">
          <div className="me-num">05</div>
          <div>
            <div className="mt-eyebrow" id="freshness" style={{ scrollMarginTop: 120 }}>{PAGE_NAME.data}</div>
            <h2 className="me-h2">When everything refreshes, and how you can tell</h2>
            <p className="me-body-p">
              <b>Freshness chip.</b> Every value, chart and table has one. It grades the last successful run of
              the job that feeds it against a target set by the job&rsquo;s schedule plus a grace window: green
              on schedule, red when late or failed. It does not grade the data&rsquo;s age. It shows the source,
              update frequency, latest data date, last checked time and the red-after target. Monthly readings
              are dated by month (&ldquo;Oct 2026&rdquo;) everywhere. A section with several inputs turns red if
              any input&rsquo;s job stalls, and names it.
            </p>
            <p className="me-body-p">
              <b>Data page counts.</b> The total is the number of tracked feeds. In the sources column each
              vendor counts the feeds it supplies, and &ldquo;Built in-house&rdquo; holds every computed feed, so
              the column adds to the total. In the surfaces column a feed counts once per page it appears on.
            </p>
            <p className="me-body-p">
              <b>Search.</b> Finds US-listed stocks and funds by symbol or name, and every price-strip instrument
              by name or common name (Bitcoin or BTC, gold, oil, the 10-year, the euro). An exact symbol leads
              the list.
            </p>
            <p className="me-body-p">
              <b>Price strip.</b> A US index in session shows the time of its last tick (&ldquo;live 9:44
              am&rdquo;); when the quote trails its fetch by more than three minutes it reads <b>delayed</b> with
              the quote&rsquo;s time (the Russell 2000 runs about fifteen minutes behind on the free feed).
              Everything else shows the weekday of its close (&ldquo;Fri close&rdquo;); a quote from an earlier
              New York day is labelled with that day. Bitcoin is live around the clock, measured from the last
              daily close at midnight UTC. Overseas closes, currencies and commodities show their last completed
              close. A live tile prints nothing until the first live quote arrives, so it never shows the stored
              close first and then jumps. Hovering a tile shows its full name, value, move and the session the move
              belongs to. Pressing pause settles the strip so no tile is left half under the fade beside the controls.
            </p>
            <p className="me-body-p">
              <b>Status line.</b> The line under the top bar gives the date and the US market state. In the session
              it reads <i>stock indexes live · other prices as of</i> the weekday of the last completed US close,
              because rates, credit, currencies and commodities are daily series; outside the session it reads
              <i> prices as of</i> that close. The feeds pill on the right grades every tracked feed against its
              freshness target.
            </p>
            <p className="me-body-p">
              <b>Schedule.</b> The pipeline runs Tuesday to Saturday mornings, after Polygon&rsquo;s overnight
              price batch lands (between 2 and 8 AM ET).
            </p>
            <table className="me-vendors">
              <thead>
                <tr>
                  <th>When (ET)</th>
                  <th>Job</th>
                  <th>What it does</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>By 8:00 AM</td>
                  <td>Price batch</td>
                  <td>Pulls Polygon&rsquo;s overnight price batch (~12,200 tickers).</td>
                </tr>
                <tr>
                  <td>9:40 AM · 1st trading day</td>
                  <td>Quality Trend scoring</td>
                  <td>Scores the universe, writes the 20-name target book and places the orders. Repeat runs through the 5th if a run is missed.</td>
                </tr>
                <tr>
                  <td>5:10 PM · daily</td>
                  <td>Quality Trend snapshot</td>
                  <td>Records the paper account&rsquo;s equity and positions at the official 4:00 PM close (the broker&rsquo;s marks if a close is missing), stamps the time and syncs fills. Read-only at the broker.</td>
                </tr>
              </tbody>
            </table>
            <p className="me-body-p">
              <b>Closes.</b> Every job is safe to re-run, with backup runs. Only settled closes are stored:
              futures, currencies and the dollar index close at their 5 PM ET settlement, and a price from the
              next session is never filed as that day&rsquo;s close. At a futures expiry, the last ten days are
              read from the new front contract; on an expiry day when the vendor shows no real trading in the
              expiring contract (its bar only repeats the day before), the next contract is read instead. Stock history is split-adjusted to today&rsquo;s share basis.
              Currencies are not stored for Christmas Day or New Year&rsquo;s Day, when the currency market is
              closed; the vendor&rsquo;s bar for those days only repeats the day before.
            </p>

            <div className="mt-eyebrow" id="sources" style={{ marginTop: 'var(--sp-34)', scrollMarginTop: 120 }}>Data sources &amp; vendors</div>
            <h2 className="me-h2">Where every number comes from</h2>
            <p className="me-body-p">
              Every feed is registered in the data manifest with its vendor, endpoint, license and target. The{' '}
              {vendorRows.length} outside sources below match the Data page&rsquo;s source column; feeds MacroTilt
              computes itself are not listed.
            </p>
            <table className="me-vendors">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>What we ingest</th>
                  <th>Feeds</th>
                  <th>Cost</th>
                  <th>Where it shows up</th>
                </tr>
              </thead>
              <tbody>
                {vendorRows.map(([v, c, t, w, n]) => (
                  <tr key={v}>
                    <td>{v}</td>
                    <td>{c}</td>
                    <td className="num">{n}</td>
                    <td>{t}</td>
                    <td>{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        </div>{/* /.me-content */}
       </div>{/* /.me-layout */}
      </section>
    </div>
  );
}
