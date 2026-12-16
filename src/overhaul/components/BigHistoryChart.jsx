/* BigHistoryChart — wide history chart with grid-line y-ticks, area fill,
   hover crosshair, floating value tooltip. Measures its container via
   ResizeObserver so SVG viewBox matches actual rendered width — never use
   preserveAspectRatio="none" (it distorts text).
   Ported from site-overhaul lm-core.jsx, adapted for real point arrays.

   2026-06-01: added working overlays for the Ticker Detail page —
     overlays   : moving-average lines drawn on the price axis
     volume     : faint volume bars in a band along the bottom
     events     : dated vertical markers (insider / dark-pool prints)
     compareData: a second ticker, rebased to the primary's start price so
                  the two are comparable on one axis ("indexed to start").
   All series are aligned to the primary series BY DATE, so a missing or
   warm-up point (e.g. the first 199 days of a 200-day average) just leaves
   a gap rather than shifting the line. */

import React, { useState, useRef, useEffect, useMemo } from 'react';

export default function BigHistoryChart({
  points = [],          // [[isoDate, value], ...]
  accent = 'var(--mt-accent)',
  primaryLabel = 'Price',
  height = 300,
  overlays = [],        // [{ points:[[iso,val]], color, label, dash }]
  volume = null,        // [[iso, vol], ...]
  events = [],          // [{ date, label, color }]
  compareData = null,   // [[iso, val], ...] — rebased to primary start
  compareLabel = '',
  compareAccent = 'var(--mt-warn)',
  compares = [],        // [{ points:[[iso,val]], label, color, dash }] — extra
                        // normalized compare lines (e.g. index overlays); same
                        // shape-on-shape treatment as compareData
  bands = [],           // [{ from, to, color, opacity, label }] — horizontal
                        // value-space zones (amber/red pill thresholds); null
                        // from/to clamps to the chart edge
  yFormat = (v) => v.toFixed(2),
  freq = '',            // 'D' | 'W' | 'M' | 'Q' — drives hover-date precision
  rsi = null,           // [[iso, rsiValue 0-100], ...] — drawn in its own sub-pane
  rsiLabel = 'RSI(14)',
}) {
  const wrapRef = useRef(null);
  const [w, setW] = useState(800);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        // Never wider than its box: a 320px floor cut the newest three weeks of
        // every pop-up chart off the right edge on a phone (296px; 2026-12-16).
        setW(Math.max(200, Math.round(e.contentRect.width)));
      }
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const data = useMemo(() => {
    return points
      .filter((p) => Array.isArray(p) && p.length >= 2 && typeof p[1] === 'number')
      .map((p) => ({ x: p[0], y: p[1] }));
  }, [points]);

  // index of iso date -> position, so overlays/compare/events align by date
  const idxByDate = useMemo(() => {
    const m = new Map();
    data.forEach((d, i) => m.set(d.x, i));
    return m;
  }, [data]);

  // All compare-style series (legacy single compareData + the compares array)
  // share one treatment: align to the primary BY DATE keeping RAW values, then
  // draw each normalized to its OWN range so a series on a wildly different
  // scale shows its SHAPE without blowing up the primary axis (2026-06-04 fix
  // — old rebase-to-start exploded the scale). Forward-fill onto the primary's
  // dates so lower-frequency overlays draw a continuous line.
  const compareList = useMemo(() => {
    const list = [];
    if (compareData?.length) list.push({ points: compareData, label: compareLabel || 'Compare', color: compareAccent, dash: '4 3' });
    (compares || []).forEach((c) => {
      if (c?.points?.length) list.push({ points: c.points, label: c.label || 'Overlay', color: c.color || 'var(--mt-ink-2)', dash: c.dash || '4 3' });
    });
    return list;
  }, [compareData, compareLabel, compareAccent, compares]);
  const compareRaws = useMemo(() => {
    if (!data.length) return [];
    return compareList.map((c) => {
      const sorted = c.points
        .filter((p) => Array.isArray(p) && typeof p[1] === 'number')
        .slice().sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
      if (!sorted.length) return null;
      let j = 0, last = null, any = false;
      const out = data.map((d) => {
        while (j < sorted.length && sorted[j][0] <= d.x) { last = sorted[j][1]; j++; }
        if (last != null) { any = true; return last; }
        return null;
      });
      return any ? out : null;
    });
  }, [compareList, data]);

  if (!data.length) {
    return (
      <div ref={wrapRef} style={{ height, display: 'grid', placeItems: 'center',
        color: 'var(--mt-ink-3)', fontSize: 'var(--v13-t3)' }}>
        No data
      </div>
    );
  }

  const padL = 56, padR = 16, padT = 16, padB = 28;
  const usable = height - padT - padB;
  const volBand = volume ? Math.round(usable * 0.14) : 0;
  const rsiBand = rsi ? Math.round(usable * 0.22) : 0;
  const plotBot = height - padB - volBand - rsiBand;   // price area sits above the sub-panes
  const rsiTop = plotBot + volBand;                    // volume band: [plotBot, rsiTop]; rsi pane below it
  const rsiY = (v) => rsiTop + (1 - Math.max(0, Math.min(100, v)) / 100) * rsiBand;

  // y-range spans price + overlays + band edges (so a threshold sitting just
  // above the data window is still visible as a zone boundary)
  let yVals = data.map((d) => d.y);
  overlays.forEach((o) => (o.points || []).forEach((p) => { if (typeof p[1] === 'number') yVals.push(p[1]); }));
  (bands || []).forEach((b) => {
    if (Number.isFinite(b?.from)) yVals.push(b.from);
    if (Number.isFinite(b?.to)) yVals.push(b.to);
  });
  const yMin = Math.min(...yVals);
  const yMax = Math.max(...yVals);
  const yRange = (yMax - yMin) || 1;
  const yPad = yRange * 0.1;
  // A series that never goes below zero (a price, a yield, a count) never gets
  // an axis below zero: AAPL's Max window read "$-35.73" at the bottom because
  // 10% padding under a 1996 split-adjusted $0.10 crossed zero (health sweep
  // 2026-12-10, LESSONS 9.52). Series that do go negative keep full padding.
  const yLo = yMin >= 0 ? Math.max(0, yMin - yPad) : yMin - yPad;
  const yHi = yMax + yPad;

  // Each compare series drawn on its OWN normalized scale (min..max -> full
  // height), mapped into the primary's value-space so yOf() positions it.
  const compareDrawn = compareRaws.map((raw) => {
    if (!raw) return null;
    const cv = raw.filter((v) => v != null);
    if (!cv.length) return null;
    const cMin = Math.min(...cv), cMax = Math.max(...cv), cR = (cMax - cMin) || 1;
    return raw.map((v) => (v == null ? null : yLo + ((v - cMin) / cR) * (yHi - yLo)));
  });
  const anyCompare = compareDrawn.some((c) => c);
  const xOf = (i) => padL + (i / Math.max(1, data.length - 1)) * (w - padL - padR);
  const yOf = (v) => padT + (1 - (v - yLo) / (yHi - yLo)) * (plotBot - padT);

  const ticks = 4;
  const tickVals = Array.from({ length: ticks + 1 }, (_, i) => yLo + (i / ticks) * (yHi - yLo));

  const path = data
    .map((d, i) => `${i ? 'L' : 'M'}${xOf(i).toFixed(1)} ${yOf(d.y).toFixed(1)}`)
    .join(' ');
  const areaPath = `${path} L${xOf(data.length - 1).toFixed(1)} ${plotBot.toFixed(1)} L${xOf(0).toFixed(1)} ${plotBot.toFixed(1)} Z`;

  // Build a path for an overlay/compare series aligned by date (gaps allowed).
  function seriesPath(values) {
    let started = false;
    const segs = [];
    values.forEach((v, i) => {
      if (v == null) { started = false; return; }
      segs.push(`${started ? 'L' : 'M'}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`);
      started = true;
    });
    return segs.join(' ');
  }
  function overlayValues(o) {
    const byDate = new Map((o.points || []).filter((p) => typeof p[1] === 'number').map((p) => [p[0], p[1]]));
    return data.map((d) => (byDate.has(d.x) ? byDate.get(d.x) : null));
  }

  // volume bars
  const volByDate = volume ? new Map(volume.filter((p) => typeof p[1] === 'number').map((p) => [p[0], p[1]])) : null;
  const maxVol = volByDate ? Math.max(1, ...Array.from(volByDate.values())) : 1;
  const volBarW = Math.max(1, (w - padL - padR) / Math.max(1, data.length) * 0.7);

  // RSI sub-pane series, aligned to the primary by date (gaps allowed).
  const rsiByDate = rsi ? new Map(rsi.filter((p) => typeof p[1] === 'number').map((p) => [p[0], p[1]])) : null;
  const rsiValues = rsiByDate ? data.map((d) => (rsiByDate.has(d.x) ? rsiByDate.get(d.x) : null)) : null;
  function rsiSegPath(values) {
    let started = false; const segs = [];
    values.forEach((v, i) => {
      if (v == null) { started = false; return; }
      segs.push(`${started ? 'L' : 'M'}${xOf(i).toFixed(1)} ${rsiY(v).toFixed(1)}`);
      started = true;
    });
    return segs.join(' ');
  }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * w;
    const i = Math.max(0, Math.min(data.length - 1, Math.round((x - padL) / ((w - padL - padR) / Math.max(1, data.length - 1)))));
    setHover({ i, x: xOf(i), y: yOf(data[i].y), d: data[i] });
  };
  const onLeave = () => setHover(null);

  const dateLabel = (i) => {
    const iso = data[i]?.x;
    if (!iso) return '';
    const dt = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
    return dt.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  };

  const f = String(freq || '').toUpperCase();
  const hoverDateOpts =
    f === 'M' || f === 'Q'
      ? { month: 'short', year: 'numeric', timeZone: 'UTC' }
      : { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' };
  const hoverDateLabel = (i) => {
    const iso = data[i]?.x;
    if (!iso) return '';
    const dt = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
    return dt.toLocaleDateString('en-US', hoverDateOpts);
  };

  const fmtCompact = (n) => {
    n = Number(n);
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(1)}B`;
    if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
    if (Math.abs(n) >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
    return String(Math.round(n));
  };

  // Aligned series for the hover readout, and events grouped by date index.
  const overlaySeries = overlays.map((o) => ({
    label: o.label, color: o.color || "var(--mt-ink-2)", values: overlayValues(o),
  }));
  const eventsByIdx = new Map();
  for (const ev of events) {
    const i = idxByDate.get(ev.date);
    if (i == null) continue;
    if (!eventsByIdx.has(i)) eventsByIdx.set(i, []);
    eventsByIdx.get(i).push(ev);
  }
  // Only list an event type in the legend when at least one of that type is
  // actually plotted (an event whose date falls inside the visible window).
  const plotted = [...eventsByIdx.values()].flat();
  const hasInsiderEv = plotted.some((e) => (e.label || '').toLowerCase().includes('insider'));
  const hasDarkEv = plotted.some((e) => (e.label || '').toLowerCase().includes('dark'));

  return (
    <div ref={wrapRef} style={{ width: '100%', position: 'relative' }}>
      <svg
        width={w}
        height={height}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ display: 'block' }}
      >
        {/* amber/red threshold zones — behind everything else */}
        {(bands || []).map((b, k) => {
          const hiV = b.to == null ? yHi : Math.min(yHi, b.to);
          const loV = b.from == null ? yLo : Math.max(yLo, b.from);
          if (!(hiV > loV)) return null;
          const y = yOf(hiV);
          const hPx = yOf(loV) - yOf(hiV);
          if (!(hPx > 0)) return null;
          // Joe 2026-10-01: "can't even see the shading on light or dark" —
          // bands are now a solid tint plus a 1px edge on the threshold side.
          // `edge: false` suppresses the line (a zone whose boundary a
          // neighbour already draws); `edgeLabel` names the line and its value
          // and gives a bounded zone a line at its lower threshold too.
          const edgeY = b.edge === false ? null
            : b.to == null ? yOf(loV)
            : b.from == null ? yOf(hiV)
            : (b.edgeLabel && b.from > yLo && b.from < yHi ? yOf(b.from) : null);
          // Watch sits just under Risk Off: the lower label goes beneath its
          // line so the two never collide.
          const below = b.edgeLabel && b.to != null && b.from != null && (yOf(b.from) - yOf(b.to)) < 14;
          // An open-ended zone (red, running to the chart edge) fades away from
          // its threshold so the chart is not one solid block of colour; the
          // bounded amber band stays solid.
          const openTop = b.to == null, openBottom = b.from == null;
          const gid = `bandg${k}`;
          const col = b.color || 'var(--mt-warn)';
          return (
            <g key={`band${k}`}>
              {(openTop || openBottom) && (
                <defs>
                  <linearGradient id={gid} x1="0" y1={openTop ? '1' : '0'} x2="0" y2={openTop ? '0' : '1'}>
                    <stop offset="0" stopColor={col} stopOpacity={b.opacity ?? 0.22} />
                    <stop offset="1" stopColor={col} stopOpacity="0.03" />
                  </linearGradient>
                </defs>
              )}
              <rect x={padL} y={y} width={w - padL - padR} height={hPx}
                fill={(openTop || openBottom) ? `url(#${gid})` : col} opacity={(openTop || openBottom) ? 1 : (b.opacity ?? 0.22)} />
              {edgeY != null && (
                <line x1={padL} x2={w - padR} y1={edgeY} y2={edgeY}
                  stroke={b.color || 'var(--mt-warn)'} strokeWidth="1" strokeDasharray="4 3" opacity="0.8" />
              )}
              {edgeY != null && b.edgeLabel && (
                <text x={w - padR - 4} y={edgeY + (below ? 11 : -4)} textAnchor="end"
                  style={{ fontSize: 'var(--v13-t1)', fill: col, fontFamily: 'var(--mt-type-mono)' }}>
                  {b.label} {yFormat(b.from)}
                </text>
              )}
            </g>
          );
        })}

        {/* horizontal grid lines */}
        {tickVals.map((v, i) => (
          <g key={i}>
            <line x1={padL} x2={w - padR} y1={yOf(v)} y2={yOf(v)} stroke="var(--mt-line-0)" strokeWidth="1" />
            <text x={padL - 8} y={yOf(v)} textAnchor="end" dominantBaseline="middle"
              fill="var(--mt-ink-3)" style={{ font: 'var(--v13-t2) var(--mt-type-sans)' }} className="num">
              {yFormat(v)}
            </text>
          </g>
        ))}

        {/* volume bars */}
        {volByDate && data.map((d, i) => {
          const v = volByDate.get(d.x);
          if (v == null) return null;
          const h = (v / maxVol) * volBand;
          return (
            <rect key={`v${i}`} x={xOf(i) - volBarW / 2} y={rsiTop - h}
              width={volBarW} height={h} fill="var(--mt-ink-3)" opacity={0.28} />
          );
        })}

        {/* RSI sub-pane — 30/50/70 guides + line */}
        {rsiValues && (
          <g>
            {[70, 50, 30].map((lv) => (
              <line key={`rg${lv}`} x1={padL} x2={w - padR} y1={rsiY(lv)} y2={rsiY(lv)}
                stroke="var(--mt-line-0)" strokeWidth="1" strokeDasharray={lv === 50 ? '' : '3 3'} />
            ))}
            <text x={padL - 8} y={rsiY(70)} textAnchor="end" dominantBaseline="middle"
              fill="var(--mt-ink-3)" style={{ font: 'var(--v13-t1) var(--mt-type-sans)' }}>70</text>
            <text x={padL - 8} y={rsiY(30)} textAnchor="end" dominantBaseline="middle"
              fill="var(--mt-ink-3)" style={{ font: 'var(--v13-t1) var(--mt-type-sans)' }}>30</text>
            <path d={rsiSegPath(rsiValues)} fill="none" stroke="var(--mt-ink-1)" strokeWidth="1.3"
              strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* area + price line */}
        <path d={areaPath} fill={accent} opacity={0.06} />
        <path d={path} fill="none" stroke={accent} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

        {/* moving-average overlays */}
        {overlays.map((o, k) => (
          <path key={`o${k}`} d={seriesPath(overlayValues(o))} fill="none"
            stroke={o.color || 'var(--mt-ink-2)'} strokeWidth="1.4"
            strokeDasharray={o.dash || ''} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        ))}

        {/* compare lines (each normalized to its own range) */}
        {compareDrawn.map((cs, k) => cs && (
          <path key={`c${k}`} d={seriesPath(cs)} fill="none" stroke={compareList[k].color}
            strokeWidth="1.5" strokeDasharray={compareList[k].dash} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
        ))}

        {/* event markers — one dot per date, ON the price line; multiple events
            on the same day get a larger dot, with the full list shown on hover. */}
        {[...eventsByIdx.entries()].map(([i, evs]) => (
          <g key={`e${i}`}>
            <line x1={xOf(i)} x2={xOf(i)} y1={padT} y2={plotBot} stroke={evs[0].color || 'var(--mt-accent)'}
              strokeWidth="1" strokeDasharray="2 3" opacity={0.3} />
            <circle cx={xOf(i)} cy={yOf(data[i].y)} r={evs.length > 1 ? 4.5 : 3.5}
              fill={evs[0].color || 'var(--mt-accent)'} stroke="var(--mt-surface)" strokeWidth="1.5" />
          </g>
        ))}

        {/* x-axis labels */}
        {[0, Math.floor(data.length / 2), data.length - 1].map((i) => (
          <text key={i} x={xOf(i)} y={height - 8}
            textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
            fill="var(--mt-ink-3)" style={{ font: 'var(--v13-t1) var(--mt-type-sans)' }}>
            {dateLabel(i)}
          </text>
        ))}

        {/* hover crosshair */}
        {hover && (
          <>
            <line x1={hover.x} x2={hover.x} y1={padT} y2={plotBot}
              stroke="var(--mt-ink-2)" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <circle cx={hover.x} cy={hover.y} r="4.5" fill={accent} stroke="var(--mt-surface)" strokeWidth="2" />
          </>
        )}
      </svg>

      {(overlays.length > 0 || anyCompare || volume || rsi || hasInsiderEv || hasDarkEv || (bands || []).length > 0) && (
        <div style={{ display: 'flex', gap: 'var(--sp-14)', flexWrap: 'wrap', marginTop: 'var(--sp-6)', fontSize: 'var(--v13-t2)', color: 'var(--mt-ink-2)' }}>
          <LegendSwatch color={accent} label={primaryLabel} />
          {overlays.map((o, k) => <LegendSwatch key={k} color={o.color || 'var(--mt-ink-2)'} label={o.label} dash />)}
          {compareDrawn.map((cs, k) => cs && <LegendSwatch key={`lc${k}`} color={compareList[k].color} label={`${compareList[k].label} (indexed)`} dash />)}
          {[...new Map((bands || []).filter((b) => b.label).map((b) => [b.label, b])).values()].map((b, k) => (
            <LegendSwatch key={`lb${k}`} color={b.color} label={b.label} block />
          ))}
          {volume && <LegendSwatch color="var(--mt-ink-3)" label="Volume" block />}
          {rsi && <LegendSwatch color="var(--mt-ink-1)" label={rsiLabel} />}
          {hasInsiderEv && <LegendSwatch color="var(--mt-up)" label="Insider event" dot />}
          {hasDarkEv && <LegendSwatch color="var(--mt-accent)" label="Dark-pool event" dot />}
        </div>
      )}

      {hover && (() => {
        const i = hover.i;
        const rows = [[primaryLabel, yFormat(hover.d.y), accent]];
        overlaySeries.forEach((o) => { const v = o.values[i]; if (v != null) rows.push([o.label, yFormat(v), o.color]); });
        compareRaws.forEach((raw, k) => {
          if (compareDrawn[k] && raw && raw[i] != null) {
            const v = raw[i];
            // Plain number — never borrow the primary axis unit. (A crude-oil
            // overlay on a positioning chart was rendering "$91.30 as 91.3%",
            // Joe 2026-06-10.)
            const fmt = Number(v).toLocaleString(undefined, { maximumFractionDigits: Math.abs(v) >= 1000 ? 0 : 2 });
            rows.push([compareList[k].label, fmt, compareList[k].color]);
          }
        });
        if (volByDate) { const vv = volByDate.get(data[i].x); if (vv != null) rows.push(["Volume", fmtCompact(vv), "var(--mt-ink-3)"]); }
        if (rsiValues && rsiValues[i] != null) rows.push([rsiLabel, rsiValues[i].toFixed(0), "var(--mt-ink-1)"]);
        const evs = eventsByIdx.get(i) || [];
        const left = Math.max(80, Math.min(w - 80, hover.x));
        return (
          <div
            style={{
              position: 'absolute', left, top: Math.max(6, hover.y - 16),
              transform: 'translate(-50%, -100%)',
              background: 'var(--mt-surface)', border: '1px solid var(--mt-line-1)',
              borderRadius: 'var(--r-6)', padding: 'var(--sp-7) var(--sp-9)', fontSize: 'var(--v13-t2)', minWidth: 150,
              color: 'var(--mt-ink-0)', fontFamily: 'var(--mt-type-sans)',
              boxShadow: 'var(--sh-27)', pointerEvents: 'none', zIndex: 5,
            }}
          >
            <div style={{ fontWeight: 'var(--fw-600)', marginBottom: 'var(--sp-4)' }}>{hoverDateLabel(i)}</div>
            {rows.map(([label, val, color], k) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--sp-14)', lineHeight: 1.5 }}>
                <span style={{ color: 'var(--mt-ink-2)' }}>
                  <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 'var(--r-2)', background: color, marginRight: 'var(--sp-5)', verticalAlign: 'middle' }} />
                  {label}
                </span>
                <span className="num" style={{ color: 'var(--mt-ink-0)' }}>{val}</span>
              </div>
            ))}
            {evs.length > 0 && (
              <div style={{ marginTop: 'var(--sp-6)', paddingTop: 'var(--sp-6)', borderTop: '1px solid var(--mt-line-0)' }}>
                {evs.map((e, k) => (
                  <div key={k} style={{ color: e.color || 'var(--mt-ink-1)', lineHeight: 1.5 }}>● {e.label}</div>
                ))}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

function LegendSwatch({ color, label, dash, block, dot }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--sp-5)' }}>
      {dot ? (
        <span style={{ width: 8, height: 8, background: color, display: 'inline-block', borderRadius: 'var(--r-50pct)' }} />
      ) : block ? (
        <span style={{ width: 9, height: 9, background: color, opacity: 0.8, display: 'inline-block', borderRadius: 'var(--r-1)' }} />
      ) : (
        <span style={{ width: 14, height: 0, borderTop: `2px ${dash ? 'dashed' : 'solid'} ${color}`, display: 'inline-block' }} />
      )}
      {label}
    </span>
  );
}
