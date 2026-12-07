/* Methodology — the site's reading page (cream v12 system).

   Quality Trend rewrite (2026-08-17): Conviction Events was retired on
   2026-08-13 — it selected positions on a single input (dollar value of
   insider buying) with no test of who was buying or how meaningful the
   purchase was to them, and its own last day showed why that fails. §03
   Paper is rewritten around the replacement, Quality Trend v3 (20 names + MOVE brake since 2026-09-01; brake v2 2026-09-10)
   scored on momentum + trend consistency + drawdown resilience (price),
   gross profitability + cash generation + buybacks (point-in-time SEC
   fundamentals), and a meaningful-insider-buy bonus; equal weight, monthly
   rebalance, hold-until-top-25% trade band, no leverage. Backtest figures
   (Feb 2017 – Aug 2026, survivorship-free universe incl. 2,011 delisted
   companies: 21.2%/yr vs S&P 15.3%, Sharpe 0.97 vs 0.82, maxDD −19.3% vs
   −23.9%, 7 of 10 years, both halves win independently, survives 40bp
   costs) are quoted VERBATIM from paper_portfolio/QUALITY_TREND_V3.md —
   never re-derived here, never rounded differently (LESSONS 8.3). The
   Conviction Events content is deleted, not archived (LESSONS 0.10).

   §02 relabels from "Scanner" to "Idea feeds" — the Scanner PAGE left the
   nav on 2026-08-11; the Power Trend list is still published monthly, so
   its rule still needs a home here. The id
   stays "scanner" so old #scanner deep links keep landing (as do
   #power-trend). #conviction-events is gone with its book; #divergences went
   with the RSI-divergence scan (retired 2026-10-13).

   §04 Macro Scorecard (added 2026-10-21): the Trade Idea contract and the
   marking rules, every number quoted from scripts/build_trade_idea.py and
   scripts/score_trade_ideas.py (Contract v2, LESSONS 6.26). It had been
   missing since the Scorecard joined the top bar — a nav page with no
   methodology section (LESSONS 0.15). Data is now §05; its #freshness and
   #sources anchors are unchanged. Section numbers are 01–05.

   Untouched: §01 Macro + the Engine, §05 Data (freshness contract +
   manifest-derived vendor table; the stale dead-pipeline rows in the jobs
   table were replaced with the three QT jobs).

   Cream rebrand Phase B (2026-07-07): page moved to the shared home-v12
   cream system (cream-system.css) with page styles in methodology-v12.css.
   The TOC rail keeps its exact scroll-spy + anchor behavior. This is the
   site's reading page: open editorial sections on the cream ground,
   generous measure, serif section H2s, formula insets, vendor/job tables
   as putty cards. */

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
  ['macro',     PAGE_NAME.macro],
  ['scanner',   'Idea feeds'],
  ['portfolio', PAGE_NAME.paper],
  ['scorecard', PAGE_NAME.scorecard],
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
  scorecard: PAGE_NAME.scorecard, watchlist: PAGE_NAME.watchlist, email: 'Email' };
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

  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
      {/* hero -- left editorial, label + copy verbatim from the glass hero */}
      <div className="meth-hero wrap">
        <Reveal className="eyebrow2"><span className="dot" />Methodology</Reveal>
        <Reveal as="h1" className="meth-h1">How MacroTilt <i>actually</i> works.</Reveal>
        <Reveal as="p" className="sub">
          {sectionsLiteral} sections, plain English. Every page on the site
          links here for the logic behind the number. The full formula sheet
          and data-vendor table are at the bottom.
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
        {/* 01 — Macro overview */}
        <article id="macro" className="me-section">
          <div className="me-num">01</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.macro}</div>
            <h2 className="me-h2">Six categories · {liveIndicatorCount} indicators</h2>
            <p className="me-body-p">
              Every indicator on MacroTilt is sorted into one of the six panels on the Macro Landscape
              page: <b>Rates</b>, <b>Credit</b>, <b>Equities</b>, <b>Commodities</b>,
              <b> FX</b>, and <b>Financial Conditions &amp; Economy</b>. Within a category, each indicator is
              tagged by where it sits in the business cycle — <b>Lead</b>, <b>Coincident</b>, or <b>Lag</b>.
            </p>
            <p className="me-body-p">
              <b>State</b> (Calm / Elevated / Extreme) is set by where today's reading sits in the
              indicator's own <b>trailing 3-year</b> percentile range — the same window the
              positioning signals use. Cut-points depend on which tail of the indicator is unhealthy:
              high-warns indicators turn Elevated at the 75th percentile and Extreme at the 85th;
              low-warns indicators turn Elevated at the 25th and Extreme at the 15th; two-sided
              indicators warn at both ends. The detail chart shades these same amber/red zones, so
              the pill and the chart always agree. One exception: corporate bond distress (the New York
              Fed's index) is ranked against its full history since 2005, because the last three years were
              unusually calm for corporate bonds and a 3-year rank labelled an ordinary reading distressed. The 3-month SOFR futures rate is ranked against its full stored history, which starts in December 2024, because that is how far back its feed goes.
            </p>
            <p className="me-body-p">
              The <b>summary strip</b> above the panels shows three counts for each category: how many of its gauges — the
              indicators and the positioning rows together — are <b>stretched</b> (Extreme), how many are
              {' '}<b>elevated</b>, and how many indicators just printed a <b>big move</b> (the latest one-step change,
              divided by the indicator's median move over its trailing 60 observations, ranks in the
              top 10% of that same ratio over the last 3 years). The
              category with the largest share of its gauges stretched — plus half the share elevated — is
              marked the <b>hot spot</b>; when no gauge anywhere is stretched, no category is. Every panel
              lists its indicators with the last reading, the one-step change, the 3-year percentile (PCTL, 0 lowest
              to 100 highest; amber at the top or bottom 10%) and the flag word for a stretched or elevated reading.
              The flag word names the end of the 3-year range the reading sits in, read against the
              indicator's own definition — so a wide HY OAS reads CHEAP, and a low HY vs IG Ratio (the
              investment-grade fund price over the high-yield fund price, low when junk has outperformed quality)
              reads RISK-ON. A word that states a fact with a line in it is printed only on the right side of that line: the 2s10s curve reads INVERTED only below zero, and the VIX term structure INVERTED only when the VIX is above the 3-month VIX (CONTANGO only below it); an unusual reading on the wrong side reads FLAT. The same holds for CONTRACTING (ISM below 50; money, credit and the Fed balance sheet falling year on year — otherwise SLOWING or SOFT) and BELOW/ABOVE TREND (the Chicago Fed index below or above zero — otherwise SOFT or FIRM). Then come its speculator positioning rows from the CFTC: each names where speculators&rsquo;
              net position sits in its own history &mdash; SHORT in the lower quarter, LONG in the upper quarter, NEUTRAL in
              between. On a phone the panels fold, one open at a time.
              Clicking any row opens the chart.
            </p>
            <div className="me-formula" data-mono="code">
              state(today) = bin(percentile_3y(value); high-warns [75, 85] · low-warns [25, 15] · two-sided both ends)<br />
              big_move     = |Δ| ÷ median(|Δ|, trailing 60 obs) ≥ 90th percentile of the same ratio over 3 years<br />
              hot_spot     = argmax over categories of (stretched + 0.5 · elevated) / gauges, if stretched &gt; 0
            </div>

            {/* The Engine — lives on the Macro page; folded into this section
                2026-07-28 so the TOC matches the nav exactly. Anchor kept. */}
            <div className="mt-eyebrow" id="engine" style={{ marginTop: 'var(--sp-34)', scrollMarginTop: 120 }}>The Engine</div>
            <h2 className="me-h2">Two axes set the regime · stress &amp; yield</h2>
            <p className="me-body-p">
              Bond-market volatility (<b>MOVE</b>) sets the <b>stress axis</b> — it decides how much of the
              book sits in equities versus a defensive bucket. The 3-month change in the 10-year
              Treasury yield (<b>3M Δ 10y</b>) sets the <b>yield axis</b> — it decides what goes inside that
              defensive bucket when the engine de-risks, and does not change the equity weight.
            </p>
            <div className="me-formula" data-mono="code">
              stress_signal = MOVE<br />
              stress_zone   = MOVE &lt; {ST.watch} → Risk On · {ST.watch} ≤ MOVE &lt; {ST.riskOff} → Watch · MOVE ≥ {ST.riskOff} → Risk Off<br />
              entry_filter  = a de-risk only starts after 2 consecutive Fridays at or above {ST.watch};
              the return to full equity is immediate<br />
              equity_pct    = Risk On 100% · Watch 80% · Risk Off 50%  (set by stress alone)<br />
              yield_regime  = 3M Δ 10y ≥ {sgn(YT.inflBp)} bp → Inflationary · ≤ {sgn(YT.deflBp)} bp → Deflationary · else Neutral<br />
              lines         = the 75th / 85th (MOVE) and 70th / 30th (3M Δ 10y) percentiles of five years of Friday readings, re-set every week — today&rsquo;s values shown<br />
              defensive_mix = Inflationary 50% cash / 30% gold / 20% short Treasuries ·
              Deflationary 25% cash / 25% gold / 50% long Treasuries ·
              Neutral 50% cash / 25% gold / 25% long Treasuries
            </div>
            <p className="me-body-p">
              <b>Validated {validatedRange}</b> over <b className="num">{validatedWeeks}</b> weeks.{' '}
              <b>CAGR {cagrEngine}</b> vs SPY {cagrSpy}, Sharpe {sharpeEng} vs {sharpeSpy},
              max drawdown {ddEng} vs {ddSpy} — the engine takes far less of the drawdown for a
              comparable return. The defensive bucket fills only when stress crosses Watch.
              {' '}The two-week entry filter was added on 29 July 2026 after a review of every de-risk the
              engine has ever made: without it the gate fired on one-week volatility spikes, producing 69
              de-risk episodes since 1986 of which 48 lasted four weeks or less — including one that sold
              the exact bottom of the April 2025 drawdown. Requiring confirmation cuts that to 45 episodes
              and improves return, Sharpe and maximum drawdown together, in both halves of the sample and
              at every threshold pair tested. The Macro Landscape page charts every de-risked stretch
              against the S&amp;P 500.{' '}
              <FreshnessChip elementId="indicator-move-daily" variant="dot" />
            </p>
          </div>
        </article>

        {/* 02 — Idea feeds (id stays "scanner" for old deep links) */}
        <article id="scanner" className="me-section">
          <div className="me-num">02</div>
          <div>
            <div className="mt-eyebrow">Idea feeds</div>
            <h2 className="me-h2">One idea screen</h2>
            <p className="me-body-p">
              One screen runs on its own schedule and surfaces ideas. <b>Power Trend
              Momentum</b> is a monthly momentum list. Below is the rule it actually runs,
              including the exact thresholds.
            </p>

            {/* ── Power Trend ──────────────────────────────────────────── */}
            <h3 className="me-h3" id="power-trend" style={{ scrollMarginTop: 120 }}>
              Power Trend — the monthly momentum list
            </h3>
            <p className="me-body-p">
              The Power Trend signal looks for stocks already in a strong, confirmed uptrend that
              have just broken out again. It runs <b>once a month, on the 1st at 6:00 AM ET</b>, on
              the prior month&rsquo;s closing prices, and publishes a list of up to 15 names. It is
              an <b>idea feed — not auto-traded</b>: the Paper book does not hold it.
            </p>
            <p className="me-body-p">
              <b>The universe</b> is liquid US common stock: an active common-stock listing with a{' '}
              <b>last close of at least $2</b> and a <b>45-day average daily dollar volume between $50
              million and $40 billion</b>. The upper bound keeps a handful of mega-cap index proxies
              from crowding the list. Every test below is computed on daily closing prices.
            </p>
            <p className="me-body-p">
              <b>Test 1 — trend.</b> The price must sit above its <b>10-, 21-, 50- and 200-day
              exponential moving averages</b>, and its <b>3-month return</b> (63 trading days) must rank
              in the <b>top 20%</b> of that day&rsquo;s universe. <b>Test 2 — relative strength.</b> That
              same 3-month return must beat the S&amp;P 500&rsquo;s 3-month return by <b>at least 5
              percentage points</b>. <b>Test 3 — breakout trigger.</b> At some point in the trailing
              month (the last 21 trading days) the stock must have closed at a <b>new 10-day closing
              high on volume more than 1.3&times; its own 20-day average</b> — while tests 1 and 2 still
              hold as of the list date.
            </p>
            <p className="me-body-p">
              <b>The list.</b> Names passing all three are ranked by 3-month return; the list carries
              at most the <b>top 15</b>, with an industry cap — no more than 3 names from the same
              industry group (by the SEC&rsquo;s two-digit industry classification), skipped slots
              filled by the next-ranked names from other industries. A month where nothing qualifies
              publishes an explicit all-cash list. Between refreshes, a listed name that closes{' '}
              <b>below all four of those moving averages</b> — the same four the entry test requires —{' '}
              <b>drops off the list that day</b>. In the 2020–2026 simulation that drop rule cut the
              worst peak-to-trough loss from about 40% to about 30%, at the cost of a few points of
              annual return.
            </p>
            <div className="me-formula" data-mono="code">
              universe = US common stock · close ≥ $2 · 45-day average dollar volume $50M–$40B<br />
              trend    = price above the 10/21/50/200-day EMAs · 3-mo return in the top 20% of the universe<br />
              strength = 3-mo return at least 5 points above the S&amp;P 500&rsquo;s<br />
              trigger  = a new 10-day closing high on volume above 1.3&times; the 20-day average, any day in the trailing month<br />
              list     = top 15 by 3-mo return · max 3 per industry group · nothing qualifies → an explicit all-cash list<br />
              drop     = a listed name closing below all four averages leaves the list that day
            </div>
            {/* The Vol rank paragraph was removed 2026-08-11 with the Power Trend
                Momentum panel: it documented a column on that table, and the site no
                longer renders the implied-volatility reading anywhere. The daily feed
                itself keeps running (manifest element equity.lse-iv-scan-daily, now
                with no consumer surface) — documenting a column no reader can see is
                the defect LESSONS 8.13 governs. */}
            <p className="me-body-p">
              <b>The evidence, stated honestly.</b> In a January&nbsp;2020&nbsp;–&nbsp;July&nbsp;2026 portfolio
              simulation (monthly cadence, 8-name floor, industry cap, no trading costs) the rule
              returned <b>27.0% a year against 13.6% for the S&amp;P 500</b>, with a Sharpe ratio of 1.08
              and a worst peak-to-trough loss of <b>24.1%</b> — shallower than the index&rsquo;s own 34% over
              the same window. This re-validation (2026-07-23) replaced an earlier study that had
              measured a different fire-window than the deployed rule and stopped in March 2026. Two
              caveats stand. The test window is six and a half years — far shorter than the multi-decade
              evidence behind classic momentum. And the simulation ran on a <b>survivor-leaning
              cohort</b>: mostly companies that exist today. That flatters the result, because failures
              that would have been bought along the way are under-represented.{' '}
              <b>Published results of the list should be expected to run below the simulation, and single
              months can be brutal — the same rule would have lost roughly 20% in the first half of
              July 2026.</b>
            </p>
          </div>
        </article>

        {/* 03 — Paper · Quality Trend (2026-08-17 rewrite; Conviction Events
            retired 2026-08-13, its content deleted per LESSONS 0.10) */}
        <article id="portfolio" className="me-section">
          <div className="me-num">03</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.paper}</div>
            <h2 className="me-h2">One paper book · Quality Trend</h2>
            <p className="me-body-p">
              MacroTilt runs a live <b>$1,000,000 paper account</b> with no manual input and no
              broker import, live since <b>September 1, 2026</b>. It trades a single rules-based
              book, <b>Quality Trend</b>: own the <b>20 US companies</b> with the strongest
              combination of steady price trend and real profitability, equal-weighted, rebalanced
              monthly, with no leverage, plus an automatic crash brake described below. Every rule
              on this page is the deployed rule — the scoring code and this page describe the same
              system. (A 40-name version of this book ran on paper from August 17–25, 2026 on an
              account that was then closed; its brief record is preserved on the Paper Portfolio page and is
              not part of this book's track record.)
            </p>
            <p className="me-body-p">
              <b>Why the previous book was retired.</b> Conviction Events (retired 13 August 2026)
              bought whenever insiders purchased more than a set dollar amount of a stock. That
              single test asked nothing about <i>who</i> was buying, how meaningful the purchase
              was <i>to them</i>, or what condition the business was in — so a large holder
              rebalancing counted the same as a chief executive buying with conviction, and names
              days off an earnings collapse qualified. We measured it: across ten years of insider
              filings, <b>all open-market buys as a group trail the market by about 2 points over
              the following six months</b>. Raw insider buying is not a signal. What survives, as
              a bonus on top of the seven scored inputs below, is a much narrower filter.
            </p>
            <p className="me-body-p">
              <b>The score.</b> Every eligible company is ranked on seven inputs, combined with
              fixed weights. Price (55%): <b>12-month momentum</b> (45 points, skipping the most
              recent month) and <b>6-month momentum</b> (30 points, same skip) — is it winning, and
              is it still winning; <b>trend consistency</b> (15 points) — the share of the last six
              months spent above its own average, separating steady advances from jumpy ones; and{' '}
              <b>drawdown resilience</b> (10 points) — its worst peak-to-trough loss over the past
              year. Fundamentals (45 points): <b>gross profit ÷ total assets</b> (15) — is the
              business actually profitable; <b>operating cash flow ÷ total assets</b> (10) — does
              the profit turn into cash; and <b>share-count reduction</b> (20) — buybacks score
              positive, dilution scores negative. Weights sum to more than 100 because each input
              is a relative rank, not a dollar figure.
            </p>
            <p className="me-body-p">
              <b>The insider bonus — a filter, not a firehose.</b> On top of the score, a bonus of
              up to 20 points for <b>meaningful insider buying</b> over the trailing 180 days:{' '}
              <b>officers and directors only</b> (a pure 10%-owner never counts, however large the
              purchase), <b>open-market purchases only</b> (no 10b5-1 plans, grants or exercises),
              ranked by the <b>size of the purchase relative to the shares the insider already
              held</b> — a doubled stake is conviction; a 2% top-up is rebalancing. Purchases over
              $250,000 get <i>half</i> weight, because in our testing the very large dollar buys
              were the <i>worst</i> performers. The bonus is never a penalty: no insider activity
              simply means no bonus.
            </p>
            <p className="me-body-p">
              <b>Eligibility.</b> Before scoring, a company must trade <b>$100 million a day</b> on
              average, at a price of <b>$5 or more</b>, with annualized volatility <b>under 70%</b>,
              on at least 95% of trading days — and it must be an operating company with filed SEC
              financials: ETFs, trusts and funds never qualify, and a company with no filings is
              dropped rather than scored on price alone. Fundamentals are used{' '}
              <b>point-in-time</b>: a company&rsquo;s numbers enter the score only on the date they
              were actually <i>filed</i> with the SEC, never the period they refer to — the score
              never knows a quarter before the market did.
            </p>
            <p className="me-body-p">
              <b>Portfolio rules.</b> Buy the top 20 by score, <b>$50,000 per name</b> at inception
              (5% each), rebalanced on the <b>first trading day of each month</b> with orders
              submitted market-on-open. A held name is kept until it falls out of the <b>top 25% of
              the ranking</b> — not the moment it slips below rank 20 — which roughly halves
              turnover versus rebalancing to a fixed list. Long-only, <b>no leverage, no strategic
              cash</b> in normal conditions.
            </p>
            <p className="me-body-p">
              <b>The backtest, stated honestly.</b> The figures in this paragraph were computed on
              the <b>40-name, equal-weight variant with no brake</b> and are quoted unchanged; the
              live book holds 20 names and carries the brake, so treat them as evidence for the
              scoring engine, not a promise for this exact configuration. Validated{' '}
              <b>February 2017 – August 2026</b> on
              a <b>survivorship-free universe</b>: 14,632 US companies including <b>2,011 that no
              longer exist</b> — the bankrupt and the acquired stay in the sample, at their real
              exit prices. The strategy returned <b>21.2% a year against 15.3%</b> for the
              S&amp;P 500, Sharpe <b>0.97 vs 0.82</b>, Sortino 1.57 vs 1.18, worst drawdown{' '}
              <b>−19.3% vs −23.9%</b>, beating the index in <b>7 of 10 calendar years</b> with a
              worst year of <b>−6.7%</b> against the index&rsquo;s −18.2%. The sample splits into
              two independent halves and the strategy wins both — including 2017–2021, the
              index&rsquo;s best stretch. It survives punitive 40bp round-trip costs. No
              three-year window lost money.
            </p>
            <p className="me-body-p">
              <b>The caveats, also honestly.</b> Ten years of data covers the 2018 selloff, the
              2020 crash and the 2022 bear market — but not 2008. Three of the ten backtest years
              trailed the index (2019, 2021, 2025); more will come. The strategy runs a little
              more volatile than the index at full investment. The drawdown figures above are
              month-end marks; on daily marks the worst fall was &minus;33% (March 2020), which is why
              the brake table below is daily. And every backtest, however
              carefully built, flatters: <b>expect the live book to run below these numbers</b>.
              That is why it trades paper money, in public, with every rule pre-registered on this
              page.
            </p>
            <p className="me-body-p">
              <b>Data sources.</b> Prices are Alpaca&rsquo;s full-market daily history, which
              includes delisted companies. Fundamentals are SEC XBRL company filings, keyed to
              their filing dates. Insider purchases are the SEC&rsquo;s insider-filing record.
              All three are public data. Fills and account marks on the Paper Portfolio page are the paper
              broker&rsquo;s official records, snapshotted after each close.
            </p>
            <p className="me-body-p">
              <b>The crash brake &mdash; what it reads.</b> Once a day after the close, the book
              reads one number: where today&rsquo;s <b>MOVE Index</b> &mdash; the bond
              market&rsquo;s fear gauge, the same series that drives the Macro page&rsquo;s
              engine &mdash; sits against every day of its own last five years (0 = calmest
              day in five years, 1 = the most stressed). Bond-market volatility is used
              rather than the VIX because it spikes <i>before</i> the stock fall, not during it:
              in February 2020 it crossed the line on the 26th; this book&rsquo;s fall ran to
              March 20.
            </p>
            <p className="me-body-p">
              <b>What it does.</b> <b>Out:</b> when the reading closes above <b>0.95</b> two
              days running, the brake switches on and sells every position at the next open;
              the book sits in cash. <b>Back in:</b> the brake stays on until the reading closes
              below <b>0.80</b>, then buys the whole book back at full weights at the next open.
              The gap between 0.95 and 0.80 is deliberate: a reading hovering at the line
              cannot sell and buy back day after day. While on, the monthly rebalance still
              scores the book but buys nothing. The brake can only ever do those two things
              &mdash; all out, or all in. It never picks stocks, never shorts, never borrows,
              and if its data is missing it does nothing. Today&rsquo;s reading and the
              brake&rsquo;s state are shown on the Paper Portfolio page.
            </p>
            <p className="me-body-p">
              <b>The evidence, on this exact book.</b> The rule was chosen on September 10,
              2026 by replaying the 20-name book day by day from February 2017, with trades at
              the next open, 5 basis points a side, and cash earning nothing. The criterion
              was written down first: best risk-adjusted return, which had to hold in both
              halves of the sample and with the data a day late. Roughly 400 variants were run.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table className="me-vendors">
                <thead><tr><th>Feb 2017 &ndash; Sep 2026, daily marks</th><th>Return / yr</th><th>Sharpe</th><th>Worst fall</th><th>Worst year</th><th>2020</th><th>2022</th><th>Time in cash</th></tr></thead>
                <tbody>
                  <tr><td>No brake</td><td>19.8%</td><td>0.75</td><td>&minus;36.7%</td><td>&minus;6.5%</td><td>+18.7%</td><td>&minus;6.5%</td><td>&mdash;</td></tr>
                  <tr><td>VIX + high-yield, sell half (ran Sep 1&ndash;10)</td><td>16.3%</td><td>0.72</td><td>&minus;25.6%</td><td>&minus;8.8%</td><td>+10.2%</td><td>&minus;8.8%</td><td>20%</td></tr>
                  <tr><td>MOVE above 0.95 twice &rarr; cash; below 0.80 &rarr; back <b>(live)</b></td><td><b>23.7%</b></td><td><b>1.00</b></td><td>&minus;26.7%</td><td><b>0.0%</b></td><td><b>+44.3%</b></td><td><b>0.0%</b></td><td>18%</td></tr>
                  <tr><td>Same rule, sell half instead of all</td><td>22.0%</td><td>0.90</td><td>&minus;26.7%</td><td>&minus;2.5%</td><td>+32.0%</td><td>&minus;2.5%</td><td>18%</td></tr>
                  <tr><td>S&amp;P 500</td><td>15.2%</td><td>0.75</td><td>&minus;33.8%</td><td>&minus;18.2%</td><td>+18.5%</td><td>&minus;18.2%</td><td>&mdash;</td></tr>
                </tbody>
              </table>
            </div>
            <p className="me-body-p">
              The live rule beats no brake in both halves (Sharpe 1.26 vs 0.84 for 2017&ndash;21,
              0.72 vs 0.65 for 2022&ndash;26), with the data a day late, and on the 40-name
              version of the book. Every MOVE-based variant tested beat no brake; every
              VIX-based variant lost to it. It left the market three times: August&ndash;September
              2019, February 28 to April 2, 2020, and November 2021 to June 2023. Stated
              honestly: three episodes is a thin sample, and the gain rests mostly on 2020 and
              2022; the same signal is validated over forty years on the Macro engine, which is
              why it is trusted here. It protects against bond-market panics only &mdash; the
              April 2025 tariff fall, the residual worst drawdown above, had no bond panic and
              the brake stayed in. And the 2021&ndash;23 exit kept the book in cash for nineteen
              months; the book made &minus;5.9% over that stretch, so it was right, narrowly.
              The rule that ran from September 1 to 10 was the cross-asset engine&rsquo;s
              overlay lifted across untested; that was a mistake, and it is recorded as one.
            </p>
            <p className="me-body-p">
              <b>The risk cockpit &mdash; what the Paper Portfolio page measures, and how.</b> Every
              risk figure on the page is computed <b>after each close, at that close&rsquo;s
              weights, from one year of daily closes</b> in the site&rsquo;s own price feed, and stored;
              because that feed receives a session&rsquo;s closes the following morning, the figure is
              measured again once they arrive, so by the pre-open it includes the last close. The page
              shows the stored figure with the date of the last close it includes. Every formula is
              re-derived and checked in the repository, and no figure prints until a full year of
              prices exists for the name. <b>10-day Value at Risk, 99%:</b> the 1% quantile of the
              book&rsquo;s own daily return distribution (historical simulation, no bell-curve
              assumption), scaled by &radic;10 to a ten-day horizon &mdash; the standard market-risk
              convention; a normal-distribution figure is shown beside it so a reader can see how
              much fatter the real tail is. <b>Risk share per name:</b> each holding&rsquo;s marginal
              contribution to book volatility times its weight, divided by book volatility &mdash;
              shares sum to 100%, and a name carrying over twice its weight is flagged.{' '}
              <b>Variance decomposition:</b> the book&rsquo;s daily returns are regressed on the
              S&amp;P 500 fund (market share = &beta;&sup2;&middot;market variance &divide; book
              variance), then the residual on five style funds minus the market (momentum, quality,
              buybacks, small-cap, value); what those explain is the style share, the rest is
              stock-specific. <b>Active style loadings:</b> for each name, momentum, quality,
              buybacks, size and value are turned into z-scores against the <b>500 largest US
              common stocks</b> (the site holds no official S&amp;P 500 list), winsorised at the
              2.5th/97.5th percentile; the page shows the book&rsquo;s weighted z minus the
              baseline&rsquo;s cap-weighted z, rebuilt at each monthly scoring from the same data as
              the score. <b>Shock scenarios:</b> the S&amp;P 500 fund&rsquo;s actual peak-to-trough fall
              in 2000&ndash;02, 2008&ndash;09, 2020 and 2022, read from the price feed, shown three ways:
              the index itself; the book at its one-year beta with <i>no</i> brake; and the book at
              that beta <i>with</i> the crash brake replayed day by day through the episode &mdash;
              the live rule exactly (MOVE Index rank against its last five years above 0.95 on two
              consecutive closes sends the book to cash at the next open, below 0.80 brings it
              back; cash earns nothing). MOVE history starts in November 2002, so 2000&ndash;02 has
              no brake figure. The instant VIX-to-40 shock is sized by the fund&rsquo;s measured
              elasticity to the VIX since 2006 and has no brake figure, because a one-day jump
              cannot trip a two-close rule. These are projections of the rule, labelled as such
              &mdash; they assume the beta holds and are not a backtest of today&rsquo;s names.
              {' '}<b>Alerts</b> fire on exactly the rules printed
              under the alert log, and nothing else. Borrowing is a leverage rule, not a cash rule: it
              alerts when holdings exceed 105% of the account&rsquo;s value; a small margin debit below
              that is not an alert, and the all-clear line states the invested share the check used.
              {' '}<b>Price stamp.</b> The page says which prices it shows: <i>live prices</i> only while the
              US market is open (the broker&rsquo;s marks, synced every 10 minutes &mdash; the line at
              the top of the page gives the time of the last sync and says &ldquo;updated every 10
              minutes&rdquo;, so the time moves in ten-minute steps, not continuously; a sync more than
              15 minutes old in an open session reads <i>prices at</i> that time and says the update is
              late); after the bell, until
              the after-close snapshot is taken, <i>prices at 3:50 PM ET</i>; once it is, <i>after-hours
              prices</i> with the time it was taken, because the broker&rsquo;s marks at that moment
              include after-hours trading and are not the official close. The snapshot stamps its own
              time on the mark. A mark stamped inside market hours on an earlier day reads <i>prices at</i>
              {' '}that day and time, never <i>after-hours</i>. The stamp is said once, at the top of the page.
              {' '}<b>Monthly returns.</b> One figure per month, starting with the book&rsquo;s first day
              holding stock; the cash days before launch are account setup, not a month the book was
              invested. The current month is labelled month-to-date.
              {' '}<b>Index rows.</b> SPY, QQQ and DIA in the returns table are measured on each fund&rsquo;s
              official daily close (the same closes the market tape uses) for YTD and inception, so those
              figures are close-to-close. In the book&rsquo;s first calendar year there is no YTD column:
              it would repeat the inception figure, and an index row labelled YTD would contradict the
              index&rsquo;s own calendar-year return shown on every stock page. It appears in January. On the evening of a session, before that day&rsquo;s official
              close is loaded, the row uses the snapshot price for that one day.
              {' '}<b>The Day column</b> is one measurement for every row: the latest snapshot&rsquo;s marks
              against the previous snapshot&rsquo;s marks, for the book and for the three funds alike,
              because the snapshot records them at the same minute. A note under the table names the
              two marks it runs between. QQQ tracks the Nasdaq-100, not the Nasdaq Composite shown on
              the tape.
              {' '}<b>Exposure.</b> The Exposure tile and the sentence in the risk checks print the same
              figure: stock held as a share of the book&rsquo;s value at the latest mark.
              {' '}<b>Held since.</b> The holdings table shows the first day of each name&rsquo;s current run
              in the book, read from the daily position records: a name present on a day it was absent
              the day before starts a run that day, and a name that drops out ends its run, so a
              sell-out followed by a later buy-back is a new run (matching the broker&rsquo;s average
              cost). A gold date marks a name bought on the day of the latest mark shown on the page, and
              the Days held column (under &ldquo;Columns&rdquo;) counts calendar days from that first day to
              that date. A name in this month&rsquo;s list that the
              broker has not filled yet reads <i>not yet bought</i>.
            </p>
            <div className="me-formula" data-mono="code">
              eligible = $100M+ daily dollar volume · price ≥ $5 · volatility ≤ 70% · operating company with SEC filings<br />
              score    = 0.45·mom12 + 0.30·mom6 + 0.15·trend + 0.10·drawdown + 0.15·gross_profit/assets + 0.10·cash_flow/assets + 0.20·buyback (all cross-sectional ranks)<br />
              insider  = + up to 0.20 bonus · officers/directors only · open-market only, no 10b5-1 · ranked by purchase ÷ existing stake · buys &gt; $250k half-weighted · never a penalty<br />
              book     = top 20 · equal weight · monthly rebalance at the open · hold until out of the top 25%<br />
              brake    = daily, after the close · MOVE Index rank vs its last 5 years · &gt; 0.95 two days running → all to cash · then &lt; 0.80 → all back in<br />
              risk     = no leverage · ~5% per name · the monthly exit band · the brake — no per-stock stops<br />
              cockpit  = 1y daily closes at today's weights · VaR₁ = −quantile₀.₀₁(book daily return), VaR₁₀ = VaR₁·√10 · risk share = w·(Σw)/σ² · market = β²σ²ₘ/σ², style = residual explained by (MTUM, QUAL, PKW, IWM, VLUE) − SPY, specific = the rest · z vs 500 largest US stocks, winsorised 2.5/97.5 · shocks = β × SPY peak-to-trough, with and without the brake replayed (state at close t governs day t+1; cash = 0)
            </div>
          </div>
        </article>

        {/* 04 — Macro Scorecard: the Trade Idea contract and how every call is
            marked. Every number here is quoted from scripts/build_trade_idea.py
            and scripts/score_trade_ideas.py (LESSONS 9.3); rewritten 2026-10-21
            for Contract v2 (LESSONS 6.26); exit-level rule updated 2026-11-24
            (LESSONS 10.13). */}
        <article id="scorecard" className="me-section">
          <div className="me-num">04</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.scorecard}</div>
            <h2 className="me-h2">Every trade call, and how it is marked</h2>
            <p className="me-body-p">
              MacroTilt publishes a trade idea only when one clears a written contract, and then marks
              it in public until it closes. Research runs every morning before the US open; at most{' '}
              <b>two notes publish in any rolling seven days</b>, and most days publish nothing. A note
              that cannot name something to buy or sell is not published. Nothing publishes without a
              human tap; the contract below is what the idea has to survive first.
            </p>

            <h3 className="me-h3" id="scorecard-contract" style={{ scrollMarginTop: 120 }}>
              What a note has to clear before it publishes
            </h3>
            <p className="me-body-p">
              <b>A measured edge, with a baseline.</b> The note names the signal behind the call
              (positioning, technicals, relative value, flows, a cross-asset divergence, credit, volatility
              structure, calendar mechanics or market structure), the historical cases it was tested on,
              what followed, and the <b>unconditional outcome over the same holding period</b> — a hit
              rate means nothing until you know the rate from any start date. A famous valuation ratio
              (CAPE, the Buffett indicator, the equity risk premium) may appear as context but may not be
              the driver. The horizon is at most <b>18 months</b>.
            </p>
            <p className="me-body-p">
              <b>The return bar is a pace.</b> The note states the return it calls for on the position a
              retail account would hold, and that return must run at <b>20% a year</b> — the S&amp;P
              500&rsquo;s long-run 10% plus a 10-point margin — pro-rated to the horizon: 1.67% for one
              month, 5% for three, 10% for six, 20% for twelve. Every leg names a vehicle a US
              retail brokerage can hold: a listed stock, a fund, or listed options on one — never a
              futures contract or a swap.
            </p>
            <p className="me-body-p">
              <b>The exit level is tested, not assumed.</b> The note states what the position loses if
              its exit level prints, and the call must pay <b>at least that much</b>. It also replays
              its own historical cases with that exit level applied — out at the exit level when it
              prints, otherwise held to the horizon — and shows how many cases were stopped out, the
              average and median result, and the share that ended higher. That <b>average with the
              exit applied</b> must still clear the return bar, and the expected return the note
              publishes can be no higher than the better of that average and median. This rule applies
              to notes dated from November 25, 2026. Earlier notes had to pay at least twice the loss
              at the exit level, with no replay; that rule looked only at the size of the gain against
              the size of the loss, not at how often each happened, and it forced exit levels so tight
              that sound ideas were stopped out on the way to working.
            </p>
            <p className="me-body-p">
              <b>Today&rsquo;s conditions.</b> The note names the one factor it says is driving the
              move and counts how many of its historical cases share today&rsquo;s state on it. With{' '}
              <b>five or more</b> matching cases, the edge has to hold inside those cases alone. With
              fewer, the idea may still publish only if the cases&rsquo; returns did not depend on that
              factor — the correlation between each case&rsquo;s return and the factor&rsquo;s move over
              the hold must be <b>under 0.30</b> in absolute value — and then the note says so in plain
              words, carries an exit level at most <b>two thirds</b> of the expected return (one third
              on notes dated before November 25, 2026), and is sized at half the standard weight.
            </p>
            <p className="me-body-p">
              <b>Positioning edges</b> (bets that an extreme in futures positioning reverses) are measured
              on the full record with each week ranked only against the history available that week,
              counted in <b>at least ten independent episodes</b> at least 13 weeks apart, split by
              whether price was above or below its 200-day average, over <b>at least ten years</b> of
              data — or, when the contract or trader category is younger than that, over its full
              history provided the edge keeps the same sign at every threshold from the published
              percentile to twice it. One sign flip and the note is refused.
            </p>
            <p className="me-body-p">
              <b>Shorts.</b> Any short may publish if a retail account can express it: put options,
              a pair against a long, an outright short of a liquid fund, or an inverse fund held at
              most four weeks. A lagging asset is not a falling asset: an <b>outright short</b> must
              show the asset&rsquo;s own median forward return below zero, not just below the market;
              an edge that is only relative publishes as a pair. Every short-containing note states
              its expected return against simply holding the S&amp;P 500.
            </p>
            <p className="me-body-p">
              <b>Event ideas.</b> A second kind of note: a defined-risk options spread on one named
              event with a date, resolving within <b>six months</b>. It has no backtest; it passes three
              tests instead — the note&rsquo;s own odds of the event are at least <b>1.5 times</b> the
              breakeven odds the premium implies, each link in the chain from the event to the
              instrument carries a measured number from a dated source, and the structure is a spread
              or single option on a listed underlying with the premium stated as the most it can lose.
              It is exempt from the pace bar and the exit-level rule: the premium is the stop.
            </p>
            <p className="me-body-p">
              <b>Option vehicles.</b> A directional note may tell the reader to buy a listed put or call
              instead of shares. Then the note states the contract — the fund, put or call, strike and
              expiry — the Scorecard marks that option (see below), and the expected return and the
              loss at the exit level are stated on the premium, so the bar is judged on the trade the
              reader actually holds. An option note must still pay <b>at least twice</b> what the
              premium loses at the exit level, and does not carry the replay. The move in the
              underlying the note calls for is stated separately, and that is what the book test paces.
            </p>
            <p className="me-body-p">
              <b>The book.</b> The book is a notional 100. A standard idea is sized at <b>10</b>, an
              idea published under the fewer-than-five-cases rule at <b>5</b>, an event idea at{' '}
              <b>1 to 2</b> of premium; the rest is cash. A candidate is rejected if its daily returns
              over the last 126 sessions ran at more than <b>0.60</b> correlation with any open call,
              and a standard idea must raise the book&rsquo;s expected return over the S&amp;P per unit
              of volatility at the real weights. The weight is written at publication and never changed.
            </p>
            <div className="me-formula" data-mono="code">
              bar       = 20% a year pro-rated to the horizon · expected return ≥ loss at the exit level (≥ 2 × on an option)<br />
              exit      = same cases replayed with the exit level · average ≥ the bar · expected return ≤ the better of that average and median<br />
              edge      = cases · what followed · the unconditional outcome over the same hold<br />
              today     = ≥ 5 matching cases, or |corr(case return, factor move)| &lt; 0.30 at half size and a two-thirds stop<br />
              position  = ≥ 10 episodes · ≥ 10 years or full history with no sign flip to 2× the threshold<br />
              short     = the asset's own median forward return &lt; 0, else a pair only<br />
              event     = our odds ≥ 1.5 × breakeven · measured transmission · premium is the max loss · resolves ≤ 6 months<br />
              book      = 100 notional · weights 10 / 5 / 1–2 · |correlation with any open call| ≤ 0.60
            </div>

            <h3 className="me-h3" id="scorecard-marking" style={{ scrollMarginTop: 120 }}>
              How each call is marked
            </h3>
            <p className="me-body-p">
              <b>Entry</b> is the last closing price that had settled when the note published — the
              price a reader was looking at, looked up by timestamp so it cannot be chosen. A close is
              treated as settled from 5 PM ET. Every call is marked as the <b>price return</b> of the
              series or fund the note named, on both sides of a spread, netted; no dividends, interest,
              costs or financing. Next to every call is the same yardstick: what the <b>S&amp;P 500</b>{' '}
              did over exactly the same days, read on or before the call&rsquo;s own mark date and left
              blank if the index is more than four days behind it.
            </p>
            <p className="me-body-p">
              <b>Four dates, one schedule.</b> Every call carries the same four dates on the homepage
              card, in the full note and on its Scorecard row: <b>published</b> (the moment the note went
              out, shown with its time in New York — not the research day printed inside the note,
              which can be earlier), the <b>entry close</b> (the close it is marked from — the last
              settled close before publication, so a note published before the open on a Thursday is
              marked from Wednesday&rsquo;s close), the <b>planned close</b> (the entry close plus the
              horizon the note states) and, for an option, its <b>expiry</b>, which can fall after the
              planned close. All four come from the scorer&rsquo;s own output; no page works them out
              for itself. <b>Days held</b> is counted from the entry close to the close the row is
              marked at — the Scorecard&rsquo;s as-of date for an open call, the close date for a closed
              one — and that date is printed beside the number; it never counts to today.
            </p>
            <p className="me-body-p">
              <b>A call closes</b> at the earliest of three things: the stated exit level printing
              (the call is marked there and does not run on into a recovery); the <b>weekly review</b>,
              every Monday, finding a critical claim the note relied on no longer holds (closed at the
              last close before that review); or the planned close date. An <b>event idea</b> is marked
              at expiry from the underlying&rsquo;s closing price against its strikes — the payoff
              divided by the premium, so the result runs from a loss of the whole premium to the stated
              payoff ratio — shown as open before expiry, and closed early only when the weekly review
              finds the event decided, at the spread&rsquo;s value that day. A note that tells the
              reader to buy a listed <b>put or call</b> outright is marked as that option, never as the
              index or fund it is on: its value is modelled every day (Black-Scholes from the
              underlying&rsquo;s close, an implied-volatility index such as the VIX, and the 2-year
              Treasury yield; intrinsic value at expiry) and the return is on the premium, which is the
              most it can lose. The premium is the price the note stated or the model&rsquo;s price at the
              entry close, and the row says which. The exit level on the underlying still closes it.
              Because an option can be worth several times its premium for a day and then give it back,
              the cumulative chart can peak well above what a call finally contributes; when a closed
              call&rsquo;s best day added three points or more above its final contribution, a line under
              the chart names the call, the day and both figures.
            </p>
            <p className="me-body-p">
              <b>The book figures.</b> A call&rsquo;s <b>contribution</b> is its weight multiplied by its
              own return, in points of the 100: a call at weight 10 that returns 20% contributes 2.
              Realized is the sum for closed calls, shown by the year they closed; unrealized is the sum
              for open calls; the two add to the book&rsquo;s total return exactly. The benchmark at
              book level is the S&amp;P 500 held at the same total weight the book had invested each
              day. Annualized figures are withheld below 28 days of history, and <b>no hit rate is
              shown until ten calls have closed</b> — below that a single outcome moves it by ten
              points. Every call is listed, including the ones that did not work. Calls published
              before October 21, 2026 were assigned the standard weight of 10 and say so.
            </p>
            <div className="me-formula" data-mono="code">
              entry        = last settled close before publication (settled from 5 PM ET)<br />
              planned      = entry close date + the note's stated horizon (weeks or months) · shown with the publication date and, for an option, its expiry<br />
              mark         = price return of the named series, long minus short, no costs<br />
              benchmark    = S&amp;P 500 over the same days, read on or before the mark date (blank if &gt; 4 days stale)<br />
              close        = exit level printed · weekly review finds a critical claim broken · planned close date<br />
              event mark   = intrinsic value at expiry ÷ premium − 1 (−100% to the payoff ratio)<br />
              option mark  = modelled put/call value ÷ premium − 1 (Black-Scholes from the underlying's close, VIX-type vol, 2-year yield; intrinsic at expiry)<br />
              contribution = weight × return ÷ 100 · realized + unrealized = total · no hit rate below 10 closed calls
            </div>

            <h3 className="me-h3" id="scorecard-daily-check" style={{ scrollMarginTop: 120 }}>
              The daily thesis check
            </h3>
            <p className="me-body-p">
              Every weekday after the close, in code and with no judgment, each open call&rsquo;s
              written conditions are re-measured against the latest data. Two tests run. The{' '}
              <b>level test</b> reads each condition the note wrote down at publication (for example
              &ldquo;high-yield spreads at or above 300bp&rdquo;). The <b>give-back test</b> reads the
              move the call was built on — from where the note says it began to its best reading since
              publication — and trips the call when more than a third of that move has been handed back,
              even while the level test still passes. A note may set that limit anywhere from 10% to 50%.
              A call trips when a critical condition breaks or the move is given back; Joe is emailed
              once per trip, and nothing is sent on a quiet day.
            </p>
            <p className="me-body-p">
              A trip is a warning, not a close: the call still closes only at its exit level, its planned
              date, or the weekly review&rsquo;s verdict, and the next Trade Idea run and the Monday review
              must each say whether a tripped call stands. The Monday review is written before the open
              from the previous session&rsquo;s marks, so the Scorecard&rsquo;s Last review column names
              that close beside the review&rsquo;s date. A reading more than five business days old is
              reported as stale, never as a pass. Notes published before October 31, 2026 take their
              conditions and starting levels from their own text and evidence, copied once. From that
              date every critical condition must carry its machine form, and a note&rsquo;s title states
              dated facts (&ldquo;66bp wider in six weeks&rdquo;) rather than a present-tense trend
              (&ldquo;widening&rdquo;) that can go stale while the note is live.
            </p>
            <div className="me-formula" data-mono="code">
              level test = each condition's series vs its stated line, on the latest settled reading (stale after 5 business days)<br />
              give-back  = (best reading since publication − latest) ÷ (best − move start) &gt; 1/3 → trip<br />
              alert      = once per call and reason, after the 7 PM ET mark · a trip never closes a call by itself
            </div>
          </div>
        </article>

        {/* 05 — Watchlist (2026-11-11). Written from the production code:
            supabase/migrations/20261111_watchlist_page.sql (stock_facts_build,
            qt_factor_scores) and pages/WatchlistPage.jsx. */}
        <article id="watchlist" className="me-section">
          <div className="me-num">05</div>
          <div>
            <div className="mt-eyebrow">{PAGE_NAME.watchlist}</div>
            <h2 className="me-h2">Your own lists, and where every column comes from</h2>
            <p className="me-body-p">
              The {PAGE_NAME.watchlist} page keeps lists of stocks against your sign-in, so the same lists,
              notes, tags, column layout and saved views appear on any device you sign in from. Nobody else
              can read them. A list holds up to 200 stocks. Each stock is saved with its newest closing
              price at the moment you add it, the same close the page shows, which is what <b>Price when added</b> and <b>Since added</b> are
              measured from.
            </p>
            <p className="me-body-p">
              <b>Prices are closing prices, not live quotes.</b> Every market figure on the page is read
              from one stored record per stock that is rebuilt after each close, once the day&rsquo;s prices
              have loaded, and again the next morning. The page names the close its prices are from. A stock
              with no price on the latest close shows dashes and says so.
            </p>
            <p className="me-body-p">
              <b>The same close as the stock page.</b> The full market&rsquo;s closing prices arrive the
              morning after a session, so on the evening of a session the stored record is still the prior
              day&rsquo;s. The page does not wait for it: for each stock on your list it reads that
              day&rsquo;s own closing price, the same one the stock&rsquo;s own page shows, and carries the
              stored record forward to it. <b>Last close</b>, <b>Day</b> and volume are that session&rsquo;s
              own figures. Each return is the stored return compounded with the move since, so until the
              morning rebuild its window is one session longer than its label. The 52-week high and low
              widen if the session set one, and the comparison with the 50-day and 200-day averages uses
              the new close against the stored average.
            </p>

            <h3 className="me-h3" id="watchlist-columns" style={{ scrollMarginTop: 120 }}>
              How each column is measured
            </h3>
            <p className="me-body-p">
              <b>Price and returns.</b> <b>Day</b> is the last close against the close before it. <b>1 week</b>,{' '}
              <b>1 month</b>, <b>3 months</b> and <b>1 year</b> are the price change since the last close on or
              before the same date one week, one month, three months and one year earlier — calendar spans, so a
              holiday week is still Friday to Friday (the stock pages use the same rule); <b>YTD</b> is measured from the last close of the previous calendar year. These
              are price changes: dividends are not added back, here and in the Performance panel of every stock
              page. A change that rounds to zero prints as 0.0%, in neither colour.
            </p>
            <p className="me-body-p">
              <b>Technicals.</b> The <b>52-week high</b> and <b>low</b> are the highest and lowest prices traded
              in the last 252 trading days, and the two distance columns compare the last close with each. They
              are shown only for a stock with at least 200 trading days on file. <b>vs 50-day avg</b> and{' '}
              <b>vs 200-day avg</b> compare the last close with its average close over those windows.{' '}
              <b>Volume vs avg</b> is the last day&rsquo;s share volume divided by the average over the past 63
              trading days, and <b>Daily $ volume</b> is the average dollars traded per day over the same window.
            </p>
            <p className="me-body-p">
              <b>Dividends.</b> <b>Next ex-dividend</b> is the earliest declared ex-dividend date from today
              onward; a company that pays a dividend but has not declared the next one reads <i>not declared</i>,
              and one that pays none reads <i>no dividend</i>. <b>Dividend yield</b> follows the same rule as the ticker page: the latest regular cash
              dividend multiplied by its declared payments per year (or the last twelve months of regular
              dividends where no frequency is declared), divided by the last close. A stock whose last regular
              dividend is more than 400 days old shows no yield.
            </p>
            <p className="me-body-p">
              <b>Short interest.</b> The share of the freely traded shares sold short and the days to cover,
              from the most recent exchange settlement report, which is published twice a month.
            </p>
            <p className="me-body-p">
              <b>Insiders.</b> <b>Insider buying</b> is the dollar value of open-market share purchases by the
              company&rsquo;s officers, directors and large holders over the last 90 days, from their regulatory
              filings; <b>Insider buyers</b> counts the different people who bought. Grants, option exercises
              and sales are not counted.
            </p>
            <p className="me-body-p">
              <b>{PAGE_NAME.paper} columns.</b> <b>1-yr trend</b>, <b>Profitability</b>, <b>Buybacks</b> and{' '}
              <b>Style</b> use the same formulas as the {PAGE_NAME.paper} page and are measured once a month,
              at the same scoring run that builds the paper book, for every US common stock with a full year of
              prices. <b>Style</b> is the style a stock shows most strongly — momentum, quality, buybacks, small
              size or value — against the 500 largest US stocks; a stock that does not stand out on any of them
              reads &ldquo;None dominant&rdquo;. A stock held in the paper book shows the book&rsquo;s own stored
              figures, so the two pages always agree. <b>In Paper Portfolio</b> is the holding&rsquo;s market
              value divided by the book&rsquo;s equity at the latest close on record. Funds have no style
              figures.
            </p>
            <p className="me-body-p">
              <b>Company.</b> <b>Market cap</b> is the share count in the listing reference record priced at
              the last close shown in the row, so it moves with the price beside it. <b>Industry</b> comes from
              the same record. Both are blank for funds and for companies that record does not cover. For a
              stock listed less than a year ago, <b>52-wk high</b>, <b>low</b> and the distance from them are
              measured since its listing day, which is the whole of its trading year.
            </p>
            <p className="me-body-p">
              <b>Earnings.</b> <b>Next earnings</b> is the earliest date in the next three months on which
              the company is expected to report results, read once a day from a public earnings calendar,
              with whether it falls before the market opens or after it closes where the calendar says. A
              date is firm once the company announces it; a date several weeks out is the calendar&rsquo;s
              estimate from the company&rsquo;s reporting history and can move. A company with no date in
              the next three months reads <i>not announced</i>. <b>Days to earnings</b> counts calendar days from today.
              Analyst ratings and price targets are not shown: the site has no licensed source for them.
            </p>

            <p className="me-body-p">
              <b>Headlines on a stock page.</b> The News panel searches public news by the stock&rsquo;s
              symbol, then keeps only headlines about that company: ones that print the symbol itself (not
              as part of another listing such as &ldquo;VRV.DE&rdquo;) or name the company. Quote pages
              for single option contracts, and stories about another company that shares the letters, are
              left out &mdash; so a short symbol such as DE or KO can show fewer than ten.
            </p>
            <p className="me-body-p">
              <b>The price chart on a stock page.</b> The line is green when the stock closed higher at the
              end of the window you have chosen (1M, 3M, 6M, 1Y, 5Y, Max or your own dates) than at its
              start, and red when it closed lower &mdash; the colour describes the move the chart draws, not
              the last session&rsquo;s change, which is printed beside the price.
            </p>
            <p className="me-body-p">
              <b>Company names.</b> Every page names a company the same way: the registered name without
              its share class or legal suffix. A registered name filed in capitals is set in ordinary
              capitals, keeping the company&rsquo;s own spelling where it has one (RingCentral, HubSpot,
              AbbVie, CBRE).
            </p>
            <h3 className="me-h3" id="watchlist-table" style={{ scrollMarginTop: 120 }}>
              Sorting, ordering and views
            </h3>
            <p className="me-body-p">
              Click a column heading to sort by it; hold Shift and click another to sort within the first, up
              to three deep. With no sort applied the list is in your own order, and a row can be dragged to a
              new place. Columns can be shown, hidden, dragged into a new order and resized; double-clicking a
              column&rsquo;s right edge, or <b>Fit all</b>, sizes columns to their contents. A <b>view</b> is a
              saved set of columns with its sort, and applies to every list. Grouping gathers the list under
              industry or under your own tags. The summary line is a plain average across the stocks in the
              list, not weighted by size.
            </p>
          </div>
        </article>

        {/* 06 — Data (freshness contract + sources & vendors;
            #freshness / #sources anchors kept for deep links) */}
        <article id="data" className="me-section">
          <div className="me-num">06</div>
          <div>
            <div className="mt-eyebrow" id="freshness" style={{ scrollMarginTop: 120 }}>{PAGE_NAME.data}</div>
            <h2 className="me-h2">When everything refreshes, and how you can tell</h2>
            <p className="me-body-p">
              Every value, chart, gauge and table on MacroTilt sits next to a <b>freshness chip</b>. The
              chip grades off the <b>last successful pull</b> — the last time the job that feeds it ran —
              measured against a target sized to how often that job runs plus a grace window. Green means
              the job pulled on schedule; red means it has missed its window or errored. The grade is not
              the age of the data: a monthly series whose latest reading is weeks old still reads green as
              long as the daily job that fetches it keeps running. Each chip shows five things — the
              source, how often it updates, the <b>latest data</b> (the data&rsquo;s own date — for a
              monthly series, the month of the latest print), the <b>last checked</b> time (when the
              job last ran), and the target after which it turns red. The two dates are always shown
              separately and never as a single &ldquo;days ago&rdquo;. A monthly reading is dated by its
              month wherever it appears (&ldquo;Oct 2026&rdquo;), so the same print carries the same
              date on the indicator detail, the release detail and the Data page. Every detail pop-up
              prints the two dates beside its dot. When a section depends on multiple inputs, the chip
              rolls up: if any input's job has stalled, the section's chip turns red and names it.
            </p>
            <p className="me-body-p">
              <b>How the Data page counts.</b> The strip&rsquo;s total is the number of tracked feeds.
              In the sources column each outside vendor&rsquo;s count is the feeds it supplies, and one
              &ldquo;Built in-house&rdquo; tile holds every feed computed from the others, so the column
              adds to the total. In the surfaces column a feed is counted on every page it appears on,
              so those counts add to more than the total; the column says so. Selecting a tile lights
              its lineage and recedes the rest; nothing is hidden.
            </p>
            <p className="me-body-p">
              <b>Data refresh is not event status.</b> A chip says when the data last refreshed, never
              whether something has happened. On the release calendar a release counts as{' '}
              <b>released</b> once its scheduled New York time has passed; its row then shows the actual
              figure only when FRED&rsquo;s vintage history shows the newest print was first published
              that day, and a central bank&rsquo;s decision only as read from the bank&rsquo;s own statement
              (the Federal Reserve&rsquo;s FOMC statement, the ECB&rsquo;s &ldquo;Monetary policy
              decisions&rdquo;, the Bank of England&rsquo;s Monetary Policy Summary, the Bank of
              Japan&rsquo;s statement on monetary policy). Otherwise the row says Released and nothing
              more. No street consensus is shown — there is no free source for it.
            </p>
            <p className="me-body-p">
              <b>The search box.</b> The search at the top of every page finds US-listed stocks and funds
              by symbol or company name, and every instrument on the price strip by its name or a common
              one (Bitcoin or BTC, gold, oil, the 10-year, the euro). A stock opens its page; a price-strip
              instrument opens the same chart its tile opens. An exact stock symbol always leads the list.
            </p>
            <p className="me-body-p">
              <b>Every price names its session.</b> In the price strip at the top of each page, a US
              index during the session shows the time of its last tick (&ldquo;live 9:44 am&rdquo;).
              &ldquo;Live&rdquo; is a claim about the quote as well as the session: when the quote&rsquo;s
              own time trails the moment it was fetched by more than three minutes, the strip says{' '}
              <b>delayed</b> and gives the time of the quote it shows (the Russell 2000 runs about
              fifteen minutes behind the other three US indexes on the free feed). Every other figure
              shows the weekday of the close it belongs to (&ldquo;Fri close&rdquo;). A quote whose own
              time is not in today&rsquo;s New York day is that earlier day&rsquo;s last print, and is
              named that way: for its first fifteen minutes of a session the delayed Russell 2000
              still reads &ldquo;Fri close&rdquo; on a Monday, and its pop-up says the move was
              &ldquo;on Friday&rdquo;, never &ldquo;today&rdquo;. <b>Bitcoin</b> never closes, so its
              quote is live around the clock with the time of the quote, and its move is measured
              from the last daily close (the day ends at midnight UTC) &mdash; the same base as its
              stored history; if the live quote is unavailable it falls back to the last daily close
              with its weekday. Overseas closes, currencies and commodities have no intraday feed,
              so during a US session they still show the last completed close with its day. The Morning Brief carries the time it
              was written (&ldquo;written 5:41 am ET&rdquo;); any level quoted inside it is the level
              at that time, which is why a brief&rsquo;s overnight oil price can differ from the
              strip&rsquo;s prior close.
            </p>
            <p className="me-body-p">
              <b>The brief has three editions.</b> The <b>Morning Brief</b> is written between about 5:00 and
              5:45 am ET every trading day, and carries the exact time it was written. The <b>Midday Update</b> (about 12:15 pm) is written only when a gate
              fires at the 11:30 check: a CPI, jobs-report or FOMC day, or the trading day after a US
              election; a tier-1 release more than one standard deviation from consensus; the S&amp;P 500
              &plusmn;1.0%, the VIX +15% or at 30 or above; the 10-year &plusmn;10bp or the MOVE index
              +8 points; Brent &plusmn;4% or the dollar index &plusmn;0.75%; a top-50 company&rsquo;s
              pre-market report moving its stock 5% or more; or an ECB, Bank of England or Bank of Japan
              decision off consensus. The <b>Market Close</b> (about 6:45 pm, after the post-market
              earnings window) carries a scorecard line stating what the morning said and what happened.
              The Home tile shows whichever edition is newest, so a Midday Update replaces the morning
              until the close posts and Friday&rsquo;s close stays up through the weekend; the full
              brief lists the day&rsquo;s earlier editions beneath it. On a quiet day nothing is posted
              at midday and the tile says so.
            </p>
            <p className="me-body-p">
              <b>Where the brief&rsquo;s news comes from.</b> Outside headlines in all three editions
              come from publishers&rsquo; own public headline feeds (CNBC, MarketWatch, investingLive,
              Seeking Alpha, Benzinga, OilPrice, company earnings releases on PR Newswire) and from the
              Federal Reserve, the ECB, the Bank of England and the Bureau of Labor Statistics directly.
              A headline is used only if its publisher states when it was published, and any level or
              event taken from it is quoted with that time. A headline with no stated time is left out
              rather than given one. If no time-stamped headlines can be read when an edition is
              written, the edition says so and quotes no outside news.
            </p>
            <p className="me-body-p">
              The daily rebalance pipeline runs Tuesday through Saturday morning, after Polygon's full
              overnight price batch lands (the batch finishes between 2 AM and 8 AM ET the next morning,
              not same-day). Three jobs run in sequence:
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
                  <td>8:00 AM</td>
                  <td>Price batch</td>
                  <td>Pulls Polygon's full overnight price batch (~12,200 tickers).</td>
                </tr>
                <tr>
                  <td>8:30 AM</td>
                  <td>Trading scanner</td>
                  <td>Scans the universe on last night's close, writes the signal table.</td>
                </tr>
                <tr>
                  <td>9:40 AM · 1st trading day</td>
                  <td>Quality Trend scoring</td>
                  <td>Monthly: scores the full universe, writes the 20-name target book and places the orders to move the account onto it. Fully automatic, with repeat runs through the 5th of the month in case a run is missed.</td>
                </tr>
                <tr>
                  <td>5:10 PM · daily</td>
                  <td>Quality Trend snapshot</td>
                  <td>Records the paper account's equity and positions as the broker marks them when the job runs — after the bell, so the marks include after-hours trading and are labelled "after-hours prices", not the close — stamps the time, and syncs order fills. Read-only at the broker.</td>
                </tr>
                <tr>
                  <td>6:00 AM · 1st of month</td>
                  <td>Power Trend list publish</td>
                  <td>Monthly: runs the three Power Trend tests on the prior month's closing prices and publishes the list of up to 15 names; when fewer than 8 qualify the unfilled slots stay in cash.</td>
                </tr>
              </tbody>
            </table>
            <p className="me-body-p">
              Each job is safe to re-run, and backup runs fire if any one job misses its window. Evening
              price pulls store settled closes only: futures, currencies and the dollar index count a
              session as closed from its 5 PM ET settlement, and a price that has already moved into the
              next session (futures and the dollar index reopen at 6 PM ET) is never filed as that day's
              close — until the settlement is read, the tile shows the previous one, labelled with its day.
              The canonical "data is complete" run is the morning one.
            </p>
            <p className="me-body-p">
              For per-feed freshness across all sources at any time, the <b>Data</b>{' '}
              page shows every feed, when it last refreshed, and what's on its dependency chain.
            </p>

            {/* Data sources & vendors — merged into the Data section
                2026-07-28; anchor kept for deep links. */}
            <div className="mt-eyebrow" id="sources" style={{ marginTop: 'var(--sp-34)', scrollMarginTop: 120 }}>Data sources &amp; vendors</div>
            <h2 className="me-h2">Where every number comes from</h2>
            <p className="me-body-p">
              Every indicator and every market-data field is registered in the data manifest with its
              vendor, endpoint, license tier, and SLA. The {vendorRows.length} outside sources below are
              the same ones, counted the same way, as the source column of the <b>Data</b> page; feeds
              MacroTilt computes itself from these sources are not listed as sources.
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
