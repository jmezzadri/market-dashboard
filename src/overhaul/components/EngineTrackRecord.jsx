/* EngineTrackRecord — the S&P 500 with every stretch the engine spent
   defensive shaded, plus the drawdown table from the engine's backtest.

   Moved out of MacroPage.jsx on 2026-10-29 so Home's "See the track record"
   opens it in place (LESSONS 9.16 — a drill-down is not a destination). It
   used to send the reader to Macro Landscape, which has no track-record
   section: the view lives behind "See it against the market" in a pop-up.
   One component, so the two pages can never show different records. */

import React, { useEffect, useMemo, useState } from 'react';
import '../styles/modal.css';

/* Engine track record — the S&P 500 with every de-risked stretch shaded, so a
   reader can judge the stress signal against what the market actually did
   instead of inferring it from a two-year colour strip. Added 2026-07-29
   alongside the confirmation filter on the stress gate. */
export default function EngineTrackRecord({ weeks = [], spx = [] }) {
  const [bt, setBt] = useState(null);
  useEffect(() => {
    let c = false;
    fetch('/macrotilt_engine_backtest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (!c) setBt(d); }).catch(() => {});
    return () => { c = true; };
  }, []);

  const rows = useMemo(() => {
    if (!weeks.length || !spx.length) return [];
    const out = []; let j = 0;
    for (const w of weeks) {
      while (j + 1 < spx.length && spx[j + 1][0] <= w.date) j += 1;
      const p = spx[j];
      if (!p || p[0] > w.date || !Number.isFinite(p[1])) continue;
      out.push({ date: w.date, v: p[1], st: w.stress_state });
    }
    /* 2026-12-11 (LESSONS 0.11, 9.54): the index series on the site starts in
       2006 and the live engine history in November 2003, so this chart read
       "since 2006" under a drawdown table that says "1986 onward". The
       weeks before the index series come from the same backtest file the
       table reads: its S&P 500 line (dividends included), scaled to join the
       index at its first week, and the live engine's state for any week it
       has, else the backtest's replay of the rule. */
    const btw = bt?.weekly || [];
    if (out.length && btw.length) {
      const first = out[0].date;
      const live = {}; weeks.forEach((w) => { live[w.date] = w.stress_state; });
      let join = null;
      for (const w of btw) { if (w.date <= first && Number(w.spy_cumulative) > 0) join = w; }
      if (join) {
        const k = out[0].v / Number(join.spy_cumulative);
        const pre = btw
          .filter((w) => w.date < first && Number(w.spy_cumulative) > 0)
          .map((w) => ({ date: w.date, v: Number(w.spy_cumulative) * k, st: live[w.date] || w.stress_state, bt: true }));
        return pre.concat(out);
      }
    }
    return out;
  }, [weeks, spx, bt]);
  const joinYear = useMemo(() => {
    const r = rows.find((x) => !x.bt);
    return rows.length && rows[0].bt && r ? r.date.slice(0, 4) : null;
  }, [rows]);
  const liveFrom = useMemo(() => {
    const d = weeks[0]?.date;
    if (!d || !rows.length || rows[0].date >= d) return null;
    return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  }, [weeks, rows]);

  const W = 1000, H = 300, PADL = 4, PADB = 22;
  const geom = useMemo(() => {
    if (rows.length < 8) return null;
    const vs = rows.map((r) => Math.log(r.v));
    const lo = Math.min(...vs), hi = Math.max(...vs), span = hi - lo || 1;
    const x = (i) => PADL + (i / (rows.length - 1)) * (W - PADL * 2);
    const y = (v) => (H - PADB) - ((Math.log(v) - lo) / span) * (H - PADB - 10);
    const line = rows.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(r.v).toFixed(1)}`).join('');
    const bands = []; let cur = null;
    rows.forEach((r, i) => {
      const off = r.st && r.st !== 'Risk On';
      if (off && !cur) cur = { a: i, b: i, st: r.st };
      else if (off) { cur.b = i; if (r.st === 'Risk Off') cur.st = 'Risk Off'; }
      else if (cur) { bands.push(cur); cur = null; }
    });
    if (cur) bands.push(cur);
    const ticks = [];
    // A 40-year axis labelled every 3 years ran its years together at 390px;
    // label every 5 once the chart spans more than 24 years.
    const nYrs = Number(rows[rows.length - 1].date.slice(0, 4)) - Number(rows[0].date.slice(0, 4));
    const step = nYrs > 24 ? 5 : 3;
    let lastYr = null;
    rows.forEach((r, i) => {
      const yr = r.date.slice(0, 4);
      if (yr !== lastYr && Number(yr) % step === 0) { ticks.push({ x: x(i), label: yr }); lastYr = yr; }
      else if (yr !== lastYr) lastYr = yr;
    });
    return { x, y, line, bands, ticks };
  }, [rows]);

  const eps = bt?.drawdowns || [];
  const v = bt?.validation;
  const fmtPct = (n) => (n == null ? '—' : `${(n * 100).toFixed(1)}%`);

  return (
    <div className="eng-track">
      <div className="mt-eyebrow">The engine · track record</div>
      <h3>Every stretch the engine spent defensive, against the S&amp;P 500</h3>
      <p className="eng-lede">
        The line is the S&amp;P 500 on a log scale since {rows[0]?.date.slice(0, 4) || '—'}. Shaded stretches are
        the weeks the stress signal had the engine out of full equity — amber at the watch line, red at the
        de-risk line. A de-risk only starts after two consecutive Fridays above the line, which is what keeps
        one-week volatility spikes from turning into a round trip.
        {joinYear ? ` Before ${joinYear} the line is the backtest's S&P 500 with dividends, joined to the index at its first week.` : ''}
        {liveFrom ? ` Shading before ${liveFrom} is the backtest's replay of the same rule.` : ''}
      </p>
      {geom ? (
        <>
          <svg viewBox={`0 0 ${W} ${H}`} className="eng-svg" preserveAspectRatio="none" role="img"
               aria-label="S&P 500 with de-risked periods shaded">
            {geom.bands.map((b, i) => (
              <rect key={i} x={geom.x(b.a)} y={0} width={Math.max(1.5, geom.x(b.b) - geom.x(b.a))}
                    height={H - PADB} fill={b.st === 'Risk Off' ? 'var(--mt-down)' : 'var(--mt-warn)'}
                    opacity={b.st === 'Risk Off' ? 0.16 : 0.13} />
            ))}
            <path d={geom.line} fill="none" stroke="var(--mt-ink-0)" strokeWidth="1.6"
                  vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="eng-axis">
            {geom.ticks.map((t, i) => (
              <span key={i} style={{ left: `${(t.x / W) * 100}%` }}>{t.label}</span>
            ))}
          </div>
        </>
      ) : <p className="eng-lede">Chart data loading…</p>}

      <div className="eng-key">
        <span><i className="eng-sw off" />De-risked · 50% equity</span>
        <span><i className="eng-sw watch" />Watch · 80% equity</span>
        <span><i className="eng-sw on" />Fully invested</span>
      </div>

      {eps.length > 0 && (
        <>
          <h4 className="eng-h4">How deep each drawdown got · full backtest window, 1986 onward</h4>
          <table className="eng-tbl">
            <thead><tr><th>Episode</th><th>S&amp;P 500</th><th>The engine</th><th>Difference</th></tr></thead>
            <tbody>
              {eps.map((e) => {
                // From the two depths as printed, so the row always subtracts (LESSONS 9.12).
                const gap = Number((e.engine_depth * 100).toFixed(1)) - Number((e.spy_depth * 100).toFixed(1));
                return (
                <tr key={e.name}>
                  <td>{e.name}</td>
                  <td className="num">{fmtPct(e.spy_depth)}</td>
                  <td className="num">{fmtPct(e.engine_depth)}</td>
                  {/* The gap between two drawdowns is in percentage points, and an
                      episode where the engine fell further says so (2026-12-07:
                      read "1.5% shallower", and a deeper drawdown would have read
                      "no material difference"). */}
                  <td className={`num ${gap > 0.05 ? 'good' : gap < -0.05 ? 'bad' : ''}`}>
                    {gap > 0.05 ? `${gap.toFixed(1)} points shallower`
                      : gap < -0.05 ? `${Math.abs(gap).toFixed(1)} points deeper` : 'no material difference'}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
          {v && (
            <p className="eng-foot">
              Full window {(bt.weekly?.[0]?.date || '').slice(0, 4)}–{(bt.weekly?.[bt.weekly.length - 1]?.date || '').slice(0, 4)}:
              {' '}the engine returned <b>{v.engine.cagr}% a year</b> against <b>{v.spy.cagr}%</b> for the S&amp;P 500,
              with a worst drawdown of <b>{fmtPct(v.engine.max_drawdown)}</b> against <b>{fmtPct(v.spy.max_drawdown)}</b>.
              Signal read at Friday close, executed the following Monday open. {bt.calibration_label}.
            </p>
          )}
        </>
      )}
    </div>
  );
}


