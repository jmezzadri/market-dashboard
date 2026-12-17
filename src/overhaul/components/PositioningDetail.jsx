/* PositioningDetail — the drill panel for a CFTC Commitments-of-Traders market
   (the "Positioning · COT extremes" rows on /macro).

   2026-09-01: this component did not exist. MacroPage.jsx rendered
   <PositioningDetail> at line 661 and imported nothing, so clicking ANY
   positioning row — or loading /macro?pos=<market> — threw
   "ReferenceError: PositioningDetail is not defined" and blanked the whole
   page to a white screen. Reported by Joe as "I can't open Silver
   positioning… or any modal for that matter": the first crash unmounts the
   React tree, so every other modal appears dead until a reload.

   The maths shown here is read straight off public/cot_positioning.json,
   which scripts/build_cot_positioning.py computes as:
     netPct   = (non-commercial long − short) / open interest, per weekly report
     spec/comm = percentile rank of that net% inside its own trailing
                 156-week (3-year) window — pctrank() counts the share of
                 weeks at or below today's reading
     div      = spec >= 90 and comm <= 10, or spec <= 10 and comm >= 90
   Nothing is recomputed in the browser. */

import React, { useMemo, useState } from 'react';
import BigHistoryChart from './BigHistoryChart';
import PercentileBar from './PercentileBar';
import FreshnessChip from './FreshnessChip';
import { isDealer, positionRead } from '../lib/positionSide';

// The one health row every CFTC market shares; the credit rows share theirs.
const COT_HEALTH_ID = 'cftc-cot';
const CREDIT_HEALTH_ID = 'credit_positioning';

function ordSuffix(n) {
  const v = Math.abs(Math.round(n)), k = v % 100;
  if (k >= 11 && k <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[v % 10] || 'th';
}
function ord(n) { return n == null || !Number.isFinite(n) ? '—' : `${Math.round(n)}${ordSuffix(n)}`; }

function fmtDate(iso) {
  if (!iso) return '—';
  const dt = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
function signed(v, dp = 1) {
  if (v == null || !Number.isFinite(v)) return '—';
  return `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(dp)}`;
}

function sliceYears(points, years) {
  if (!points?.length || years == null) return points || [];
  const last = new Date(`${points[points.length - 1][0]}T00:00:00Z`);
  const cutoff = new Date(last.getTime() - years * 365 * 86400000);
  return points.filter((p) => new Date(`${p[0]}T00:00:00Z`) >= cutoff);
}

export default function PositioningDetail({ item, domain, blurb, onClose }) {
  const [tf, setTf] = useState('3Y');
  if (!item) return null;

  const { market, spec, comm, specNet, commNet, div, oi, asof, history } = item;
  const dealer = isDealer(item);
  const who = dealer ? 'Dealer' : 'Speculator';
  const unit = dealer ? '$bn' : '% of OI';

  const specPts = useMemo(
    () => sliceYears((history || []).map((h) => [h[0], h[1]]), tf === '1Y' ? 1 : tf === '3Y' ? 3 : null),
    [history, tf],
  );
  const commPts = useMemo(
    () => sliceYears((history || []).map((h) => [h[0], h[2]]), tf === '1Y' ? 1 : tf === '3Y' ? 3 : null),
    [history, tf],
  );
  const hasComm = comm != null && commPts.some((p) => p[1] != null);

  const label = { fontSize: 'var(--v13-t1)', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--mt-ink-3)', fontWeight: 'var(--fw-700)' };
  const statV = { fontSize: 'var(--v13-t5)', fontWeight: 'var(--fw-400)', letterSpacing: '-0.02em', marginTop: 'var(--sp-2)' };
  const accent = spec >= 90 || spec <= 10 ? 'var(--mt-down)' : spec >= 75 || spec <= 25 ? 'var(--mt-warn)' : 'var(--mt-ink-0)';

  return (
    <div className="mt-card mt-fade ind-detail" style={{ marginTop: 0, padding: 'var(--sp-24)' }}>
      <header style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--sp-16)', flexWrap: 'wrap', marginBottom: 'var(--sp-14)' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="mt-eyebrow">{domain ? `${domain} · Positioning` : 'Positioning'}</div>
          <div style={{ fontFamily: 'var(--mt-type-mono)', fontSize: 'var(--v13-t6)', fontWeight: 'var(--fw-400)', letterSpacing: '-0.02em', margin: 'var(--sp-4) 0 0', lineHeight: 1.1 }}>
            {market}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="num" style={{ fontSize: 'var(--v13-t6)', fontWeight: 'var(--fw-400)', color: accent, lineHeight: 1 }}>
            {ord(spec)}
          </div>
          <div style={{ ...label, marginTop: 'var(--sp-4)' }}>{who} percentile</div>
          <div style={{ marginTop: 'var(--sp-6)' }}>
            <FreshnessChip
              elementId={domain === 'Credit' ? CREDIT_HEALTH_ID : COT_HEALTH_ID}
              fallback={{ asOfIso: asof }}
              variant="label"
              showDates
            />
          </div>
        </div>
      </header>

      {blurb && (
        <p style={{ fontSize: 'var(--v13-t4)', lineHeight: 1.6, color: 'var(--mt-ink-1)', margin: '0 0 var(--sp-14)' }}>
          {blurb}
        </p>
      )}

      <p style={{ fontSize: 'var(--v13-t4)', lineHeight: 1.6, color: 'var(--mt-ink-1)', margin: '0 0 var(--sp-18)' }}>
        {positionRead(item, ord(spec))}
      </p>

      {div && (
        <div style={{ border: '1px solid var(--mt-warn)', borderRadius: 'var(--mt-r-md)', padding: 'var(--sp-10) var(--sp-14)', marginBottom: 'var(--sp-18)', fontSize: 'var(--v13-t3)', lineHeight: 1.55, color: 'var(--mt-ink-1)' }}>
          <b>Divergence.</b> Speculators and commercial hedgers sit at opposite three-year extremes.
          {domain === 'Commodities' ? 'The producers and users of the physical commodity' : 'The firms that hedge with these contracts'} are on
          the other side of the crowd.
        </div>
      )}

      {/* ── percentile bars ── */}
      <div style={{ display: 'grid', gap: 'var(--sp-22)', marginBottom: 'var(--sp-26)' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--sp-7)' }}>
            <span style={label}>{dealer ? 'Primary dealers — their inventory' : 'Speculators — the crowd'}</span>
            <span className="num" style={{ fontSize: 'var(--v13-t3)', color: 'var(--mt-ink-1)' }}>{ord(spec)} percentile</span>
          </div>
          <PercentileBar pct={spec} direction="bw" />
        </div>
        {hasComm && (
          <div style={{ marginTop: 'var(--sp-8)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--sp-7)' }}>
              <span style={label}>Commercial hedgers — the users</span>
              <span className="num" style={{ fontSize: 'var(--v13-t3)', color: 'var(--mt-ink-1)' }}>{ord(comm)} percentile</span>
            </div>
            <PercentileBar pct={comm} direction="bw" />
          </div>
        )}
      </div>

      {/* ── the numbers ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--sp-16)', padding: 'var(--sp-16) 0', borderTop: '1px solid var(--mt-line-1)', borderBottom: '1px solid var(--mt-line-1)', marginBottom: 'var(--sp-20)' }}>
        <div>
          <div style={label}>{who} net</div>
          <div className="num" style={statV}>{signed(specNet)}<span style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-2)', marginLeft: 'var(--sp-4)' }}>{unit}</span></div>
        </div>
        {commNet != null && (
          <div>
            <div style={label}>Hedger net</div>
            <div className="num" style={statV}>{signed(commNet)}<span style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-2)', marginLeft: 'var(--sp-4)' }}>% of OI</span></div>
          </div>
        )}
        {oi != null && (
          <div>
            <div style={label}>Open interest</div>
            <div className="num" style={statV}>{Number(oi).toLocaleString()}<span style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-2)', marginLeft: 'var(--sp-4)' }}>contracts</span></div>
          </div>
        )}
        <div>
          <div style={label}>Report week</div>
          <div className="num" style={statV}>{fmtDate(asof)}</div>
        </div>
      </div>

      {/* ── history ── */}
      {specPts.length > 1 && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--sp-12)', flexWrap: 'wrap', marginBottom: 'var(--sp-10)' }}>
            <div style={label}>{dealer ? 'Net inventory, $bn' : 'Net position as a share of open interest'}</div>
            <div className="mt-pillgroup">
              {['1Y', '3Y', 'Max'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`mt-pill${tf === t ? ' on' : ''}`}
                  aria-pressed={tf === t}
                  onClick={() => setTf(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <BigHistoryChart
            points={specPts}
            primaryLabel={dealer ? 'Primary dealers' : 'Speculators'}
            accent="var(--mt-accent)"
            height={260}
            freq="W"
            yFormat={(v) => (dealer ? `${v < 0 ? '−' : ''}$${Math.abs(v).toFixed(1)}bn` : `${v.toFixed(0)}%`)}
            overlays={hasComm ? [{ points: commPts, color: 'var(--mt-ink-3)', label: 'Hedgers', dash: '4 3' }] : []}
          />
          <p style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)', margin: 'var(--sp-8) 0 0', lineHeight: 1.55 }}>
            Weekly, from {dealer ? 'the New York Fed primary-dealer statistics' : 'the CFTC Commitments of Traders report'}. Above zero is net long, below zero net short.
            The percentile ranks the latest reading inside its own trailing 156-week range: 90 means higher than
            in 90% of those weeks, which can still be a net short.
          </p>
        </>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--sp-12)', flexWrap: 'wrap', marginTop: 'var(--sp-20)', paddingTop: 'var(--sp-14)', borderTop: '1px solid var(--mt-line-1)' }}>
        <div style={{ fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-3)' }}>
          {dealer
            ? <>Source: <b style={{ color: 'var(--mt-ink-2)' }}>New York Fed</b> · primary-dealer statistics, published weekly on Thursdays</>
            : <>Source: <b style={{ color: 'var(--mt-ink-2)' }}>CFTC</b> · Commitments of Traders, published Fridays for the prior Tuesday</>}
        </div>
      </div>
    </div>
  );
}
