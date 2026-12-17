/* IndexDrillModal — the drill for the three equity index tiles on the home
   tape (S&P 500, Nasdaq, Dow).

   Why it is NOT IndicatorDetail (Joe, 2026-08-18: "Why cant I drill into S&P,
   NASDAQ, DOW anymore?"): those three are price LEVELS, not registry
   indicators, and IndicatorDetail is built around a trailing-3-year percentile
   — the pill, the amber/red bands and the distribution bar are all the same
   statistic. A percentile of an index level is not a statistic, it is a
   restatement of the fact that indexes trend: the S&P sits near the top of its
   own three-year range in most months of most decades, and shading that red
   would be inventing a warning. Registering them in indicatorRegistry to get a
   drill would also have pushed them into Macro's indicator grids and counts,
   which is not what they are.

   So this shows what an index level actually supports: the live quote and the
   day move, trailing total-price returns over the windows people use, the
   same timeframe pills and the same chart, and drawdown from the period high.
   No percentile, no bands, no pill.

   Live price + prior close come from the SAME resolver the tape and the ticker
   pages use, so the header here and the tile behind it cannot disagree. */

import React, { useMemo, useState } from 'react';
import DetailModal from './DetailModal';
import BigHistoryChart from './BigHistoryChart';
import useLseLive from '../../hooks/useLseLive';
import { stampLive, quoteSession } from '../lib/quoteStamp';
import { sessionBase } from '../lib/sessionBase';

const TFS = ['1Y', '3Y', '5Y', '10Y', 'Max'];

export const INDEX_DRILLS = {
  spx_index: {
    key: 'spx_index',
    live: '^GSPC',
    name: 'S&P 500',
    eyebrow: 'US large-cap equities',
    blurb: 'The 500-name, float-weighted benchmark for US large-cap equities — the default definition of "the US stock market" and the reference return most portfolios are graded against.',
    source: 'Yahoo Finance ^GSPC daily closes, live quote via the site price feed.',
  },
  ndx_index: {
    key: 'ndx_index',
    live: '^IXIC',
    name: 'Nasdaq Composite',
    eyebrow: 'US technology-weighted equities',
    blurb: 'Every common stock listed on the Nasdaq exchange, market-cap weighted — heavily tilted to technology and growth, so it leads the S&P when duration is in favour and lags it when rates back up.',
    source: 'Yahoo Finance ^IXIC daily closes, live quote via the site price feed.',
  },
  dji_index: {
    key: 'dji_index',
    live: '^DJI',
    name: 'Dow Jones Industrial Average',
    eyebrow: 'US blue-chip equities',
    blurb: 'Thirty large US companies, PRICE weighted rather than market-cap weighted — a high-priced share moves it more than a large company does, which is why it can diverge from the S&P on days a single name gaps.',
    source: 'Yahoo Finance ^DJI daily closes, live quote via the site price feed.',
  },
  // Added 2026-10-14 (Joe: "why cant I click and open a modal?"). Same rule as
  // the three above — these are levels that trend, so they get the level
  // panel, not a percentile pill. Nikkei and DAX have no live quote on the
  // site price feed; the panel shows the last stored close. Bitcoin never
  // closes, so its live quote shows around the clock (2026-11-23).
  rut_index: {
    key: 'rut_index',
    live: '^RUT',
    name: 'Russell 2000',
    eyebrow: 'US small-cap equities',
    blurb: 'Two thousand US small-cap names — more domestic, more leveraged and more rate-sensitive than the S&P 500, so it is the index that moves first when the Fed path or credit conditions change, and the one that lags when only the mega-caps are working.',
    source: 'Yahoo Finance ^RUT daily closes, live quote via the site price feed.',
  },
  n225_index: {
    key: 'n225_index',
    name: 'Nikkei 225',
    eyebrow: 'Japanese equities',
    blurb: 'Japan\'s benchmark 225 names, price weighted. Trades on the yen (a weaker yen lifts exporter earnings), on Bank of Japan policy and on global risk appetite — it tends to amplify US moves overnight and is the first read on how Asia took the US session.',
    source: 'Yahoo Finance ^N225 daily closes (Tokyo session, JST date).',
  },
  dax_index: {
    key: 'dax_index',
    name: 'DAX',
    eyebrow: 'German equities',
    returnNote: 'The DAX is a total-return index (dividends reinvested), so these are total returns, not price returns.',
    blurb: 'Germany\'s 40 largest listed companies, total-return (dividends reinvested). Export- and industry-heavy — autos, chemicals, machinery — so it is the cleanest equity read on European energy costs, Chinese demand and the euro.',
    source: 'Yahoo Finance ^GDAXI daily closes (Frankfurt session, CET date).',
  },
  crypto_btc: {
    key: 'crypto_btc',
    live: 'BTC-USD',
    allHours: true,
    name: 'Bitcoin',
    eyebrow: 'Crypto — risk appetite',
    blurb: 'Bitcoin in US dollars, traded around the clock. On a macro desk it is read as a high-beta risk-appetite and dollar-liquidity gauge: it leads or exaggerates the Nasdaq when liquidity is easing and sells off hardest when it tightens.',
    returnNote: 'Bitcoin pays nothing, so these price returns are its total returns.',
    source: 'Yahoo Finance BTC-USD daily closes (UTC date; the market never closes, so each point is the day\'s last price), live quote via the site price feed.',
  },
};

function sliceByTimeframe(points, tf) {
  if (!points?.length) return [];
  const last = new Date(points[points.length - 1][0]);
  const yrs = { '1Y': 1, '3Y': 3, '5Y': 5, '10Y': 10 }[tf];
  if (!yrs) return points;
  const cutoff = new Date(last.getTime() - yrs * 365 * 86400000);
  return points.filter((p) => new Date(p[0]) >= cutoff);
}

const fmtLevel = (v) => (v == null || !Number.isFinite(v) ? '—' : v.toLocaleString('en-US', { maximumFractionDigits: 0 }));
const fmtPct = (v) => (v == null || !Number.isFinite(v) ? '—' : `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`);

/* Trailing return over N calendar days, measured from the last stored close
   back to the last close on or before the window start. Calendar-anchored, not
   bar-count-anchored, so a holiday-heavy window doesn't silently stretch. */
function trailingReturn(points, days) {
  if (!points?.length) return null;
  const lastT = Date.parse(String(points[points.length - 1][0]).slice(0, 10) + 'T00:00:00Z');
  const last = Number(points[points.length - 1][1]);
  if (!Number.isFinite(lastT) || !(last > 0)) return null;
  const cut = lastT - days * 86400000;
  let base = null;
  for (const p of points) {
    const t = Date.parse(String(p[0]).slice(0, 10) + 'T00:00:00Z');
    if (Number.isFinite(t) && t <= cut && Number.isFinite(Number(p[1]))) base = Number(p[1]);
  }
  // The window starts before our history does — say nothing rather than
  // measuring from an arbitrary first bar (LESSONS 4.4).
  if (!(base > 0)) return null;
  return ((last / base) - 1) * 100;
}

function ytdReturn(points) {
  if (!points?.length) return null;
  const lastIso = String(points[points.length - 1][0]).slice(0, 10);
  const jan1 = `${lastIso.slice(0, 4)}-01-01`;
  let base = null;
  for (const p of points) {
    const iso = String(p[0]).slice(0, 10);
    if (iso < jan1 && Number.isFinite(Number(p[1]))) base = Number(p[1]);
  }
  const last = Number(points[points.length - 1][1]);
  if (!(base > 0) || !(last > 0)) return null;
  return ((last / base) - 1) * 100;
}

export default function IndexDrillModal({ indexKey, hist, onClose }) {
  const [tf, setTf] = useState('5Y');
  const def = indexKey ? INDEX_DRILLS[indexKey] : null;
  const live = useLseLive(def?.live ? [def.live] : []);

  const points = useMemo(() => {
    const p = hist?.[indexKey]?.points;
    return Array.isArray(p) ? p.filter((r) => Number.isFinite(Number(r[1]))) : [];
  }, [hist, indexKey]);

  const sliced = useMemo(() => sliceByTimeframe(points, tf), [points, tf]);

  const q = def ? live.bySymbol?.[def.live] : null;
  const livePrice = q && q.covered && q.price != null ? q.price : null;
  // Same base as the tile (lib/sessionBase.js). Bitcoin never closes, so it
  // keeps the vendor's own previous close.
  const quoteBase = /-USD$/.test(def?.live || '')
    ? (q?.prevClose > 0 ? q.prevClose : null)
    : sessionBase(points, q?.barTs, q?.prevClose);
  const prevClose = quoteBase != null
    ? quoteBase
    : (points.length ? Number(points[points.length - 1][1]) : null);
  // With no live quote (Nikkei, DAX) the header is the last stored close, and
  // its move is that close over the one before it: the figure on the tile
  // (2026-12-16: the pop-up showed the level and a bare "close 2026-12-16").
  const lastClose = points.length ? Number(points[points.length - 1][1]) : null;
  const closeBefore = points.length > 1 ? Number(points[points.length - 2][1]) : null;
  const dayPct = livePrice != null
    ? (prevClose > 0 ? ((livePrice / prevClose) - 1) * 100 : null)
    : (closeBefore > 0 ? ((lastClose / closeBefore) - 1) * 100 : null);

  const rets = useMemo(() => ([
    { label: '1 week', v: trailingReturn(points, 7) },
    { label: '1 month', v: trailingReturn(points, 30) },
    { label: '3 months', v: trailingReturn(points, 91) },
    { label: '6 months', v: trailingReturn(points, 182) },
    { label: 'Year to date', v: ytdReturn(points) },
    { label: '1 year', v: trailingReturn(points, 365) },
  ]), [points]);

  // Drawdown from the highest close inside the SELECTED window — the number a
  // reader actually wants next to a level ("how far off the high are we").
  const dd = useMemo(() => {
    if (!sliced.length) return null;
    const peak = Math.max(...sliced.map((p) => Number(p[1])));
    const last = livePrice != null ? livePrice : Number(sliced[sliced.length - 1][1]);
    if (!(peak > 0) || !(last > 0)) return null;
    return { peak, pct: ((last / peak) - 1) * 100 };
  }, [sliced, livePrice]);

  if (!indexKey || !def) return null;

  const headline = livePrice != null ? livePrice : (points.length ? Number(points[points.length - 1][1]) : null);
  const asOf = points.length ? String(points[points.length - 1][0]).slice(0, 10) : null;
  /* What the day move is ABOUT, read off the quote's own time (2026-11-23
     check: the Russell pop-up said "today" on Monday morning for Friday's
     move, because its delayed quote was still Friday's last print).
       quote from today, market open   → "today", stamped live/delayed h:mm
       quote from an earlier day       → "on Friday", stamped "Fri close"
       market closed                   → "on the day", stamped "close"
       a market that never closes      → "since the last daily close", live h:mm */
  const sess = q ? quoteSession(q.barTs) : null;
  const quoteIsOld = !!sess && !sess.today;
  const showLive = !quoteIsOld && (live.marketOpen === true || !!def.allHours);
  const asOfDay = asOf ? new Date(`${asOf}T12:00:00Z`) : null;
  const dayWord = (opts) => asOfDay.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
  const moveWords = livePrice == null ? (asOfDay ? `on ${dayWord({ weekday: 'long' })}` : '') : def.allHours
    ? 'since the last daily close'
    : quoteIsOld ? `on ${sess.weekdayLong}`
      : live.marketOpen === true ? 'today' : 'on the day';

  return (
    <DetailModal onClose={onClose}>
      <div style={{ padding: 'var(--sp-28) var(--sp-30) var(--sp-26)' }}>
        {/* idx-detail-head keeps the right-aligned level clear of the × (2026-12-07:
            Bitcoin's "47,757" sat under it; the 11-09 rule covered only .ind-detail). */}
        <div className="idx-detail-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--sp-24)' }}>
          <div>
            <div className="mt-eyebrow">{def.eyebrow}</div>
            <h2 style={{ fontFamily: 'var(--mt-type-sans)', fontSize: 'var(--v13-t6)', fontWeight: 'var(--fw-400)', margin: 'var(--sp-4) 0 0' }}>{def.name}</h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="num" style={{ fontFamily: 'var(--mt-type-sans)', fontSize: 'var(--v13-t6)', lineHeight: 1.05 }}>{fmtLevel(headline)}</div>
            {dayPct != null && (
              <div className={`num ${dayPct >= 0 ? 'up' : 'down'}`} style={{ fontWeight: 'var(--fw-600)', fontSize: 'var(--v13-t3)', marginTop: 'var(--sp-2)' }}>
                {dayPct >= 0 ? '▲' : '▼'} {fmtPct(dayPct).replace(/^[+-]/, '')} {moveWords}
              </div>
            )}
            <div style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)', marginTop: 'var(--sp-3)' }}>
              {/* "live" only while the market is open (LESSONS 4.32; 2026-10-29: this
                  read "live" at 10 PM). After the bell the same quote is the close. */}
              {livePrice != null
                ? (showLive || quoteIsOld ? <>{stampLive(q.barTs, q.fetchedAt)} · vs prev close {fmtLevel(prevClose)}</> : <>close · vs prev close {fmtLevel(prevClose)}</>)
                : (asOfDay ? <>{dayWord({ weekday: 'short' })} close, {dayWord({ month: 'short', day: 'numeric' })}{closeBefore > 0 ? ` · vs prev close ${fmtLevel(closeBefore)}` : ''}</> : null)}
            </div>
          </div>
        </div>

        <p style={{ fontSize: 'var(--v13-t3)', lineHeight: 1.55, color: 'var(--mt-ink-2)', margin: 'var(--sp-14) 0 var(--sp-18)', maxWidth: 760 }}>{def.blurb}</p>

        {points.length > 0 ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--sp-8)', marginBottom: 'var(--sp-12)' }}>
            <div className="mt-pillgroup">
              {TFS.map((k) => (
                <button key={k} type="button" className={`mt-pill ${tf === k ? 'on' : ''}`} onClick={() => setTf(k)}>{k}</button>
              ))}
            </div>
              <span style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)' }}>
                <b className="num">{sliced.length.toLocaleString('en-US')}</b> observations
              </span>
            </div>

            <BigHistoryChart
              points={sliced}
              accent="var(--mt-accent)"
              height={260}
              freq="D"
              primaryLabel={def.name}
              yFormat={fmtLevel}
            />

            {dd && (
              <div style={{ marginTop: 'var(--sp-8)', fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)' }}>
                {dd.pct >= -0.05
                  ? <>At the high of the selected {tf} window.</>
                  : <>{fmtPct(dd.pct)} from the {tf} closing high of {fmtLevel(dd.peak)}.</>}
              </div>
            )}

            <div className="mt-eyebrow" style={{ marginTop: 'var(--sp-24)', marginBottom: 'var(--sp-10)' }}>Trailing price return</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 'var(--sp-14) var(--sp-20)' }}>
              {rets.map((r) => (
                <div key={r.label}>
                  <div style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)', letterSpacing: '.04em' }}>{r.label}</div>
                  <div className={`num ${r.v == null ? '' : r.v >= 0 ? 'up' : 'down'}`} style={{ fontSize: 'var(--v13-t5)', fontWeight: 'var(--fw-600)', marginTop: 'var(--sp-2)' }}>
                    {fmtPct(r.v)}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'var(--sp-10)', fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)' }}>
              {def.returnNote || 'Price return on the index level — no dividends, so it understates a total-return benchmark by roughly the index\'s dividend yield per year.'}{' '}
              Windows are calendar-anchored and measured from the last stored close; the live quote above is not mixed into them.
            </div>
          </>
        ) : (
          <div style={{ padding: 'var(--sp-18) 0', fontSize: 'var(--v13-t3)', color: 'var(--mt-ink-2)' }}>
            No stored daily history for this index yet — the live quote above is real, the chart is not
            available. {def.name} is quoted through the live price feed and has no nightly history feed
            behind it.
          </div>
        )}

        <div style={{ marginTop: 'var(--sp-20)', fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)' }}>Source: {def.source}</div>

      </div>
    </DetailModal>
  );
}
