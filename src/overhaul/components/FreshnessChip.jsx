/* FreshnessChip — the most-used atom across the redesign.
   Two states (Green / Red) by manifest SLA, three render variants
   (dot / label / pill). Hover shows an instant portal tooltip with the
   element name, last successful fetch, expected next fetch, SLA, and the
   reason if red.

   Wires to the existing useFreshness(elementId) hook (PR #16 rebuild)
   which is backed by data_manifest.json + pipeline_health. NEVER accepts a
   hard-coded freshness string — per site-overhaul brief.
   Site-overhaul Data Steward sign-off: every value on every page renders
   one of these.
*/

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useFreshness, registerMountedChip, unregisterMountedChip } from '../../hooks/useFreshness';
import { formatSlaDaysHours } from '../../lib/freshnessClock';


function fmtExact(iso) {
  if (!iso) return null;
  const dateOnly = iso.length === 10;
  const dt = new Date(dateOnly ? `${iso}T00:00:00Z` : iso);
  if (Number.isNaN(dt.getTime())) return null;
  // A date-only value (a session date like "2026-05-29") has no meaningful
  // time-of-day. Showing it in ET turned "May 29" into a misleading
  // "May 28, 8:00 PM EDT". Render date-only values as just the date in UTC.
  if (dateOnly) {
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  return dt.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/New_York',
    timeZoneName: 'short',
  });
}

/* A monthly reading is named by its MONTH ("Oct 2026") on every surface, so
   one print can never carry two day-of-month dates (2026-11-09). */
export function fmtMonth(iso) {
  const dt = new Date(`${String(iso).slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(dt.getTime())) return '—';
  return dt.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
export const isMonthly = (cadence) => /^m/i.test(String(cadence || ''));

function fmtAsOf(iso, cutoffEt, cadence) {
  if (!iso) return '—';
  if (isMonthly(cadence)) return fmtMonth(iso);
  const dateOnly = iso.length === 10;
  if (!dateOnly) {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '—';
    return dt.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York', timeZoneName: 'short' });
  }
  const dt = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(dt.getTime())) return '—';
  const dstr = dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  if (cutoffEt && /^\d{1,2}:\d{2}$/.test(cutoffEt)) {
    const [hh, mm] = cutoffEt.split(':').map(Number);
    const ap = hh >= 12 ? 'PM' : 'AM';
    const h12 = hh % 12 || 12;
    return `${dstr} \u00b7 ${h12}:${String(mm).padStart(2, '0')} ${ap} ET`;
  }
  return dstr; // date-only series carry no real intraday time — never fabricate one
}

function fmtFetched(iso) {
  if (!iso) return '—';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '—';
  return dt.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York', timeZoneName: 'short' });
}

/* Plain-English Frequency, e.g. "Daily, trading days". */
function freqLabel(cadence, calendar) {
  const cal = calendar === 'nyse-trading-day' ? 'trading days'
    : calendar === 'us-business-day' ? 'business days' : null;
  const cad = cadence ? cadence.charAt(0).toUpperCase() + cadence.slice(1) : null;
  if (cad && cal) return `${cad}, ${cal}`;
  return cad || cal || '—';
}

/* Plain-English ET fetch time, e.g. "15:30" or "18:00 (UTC 22:00)" → "3:30 PM". */
function etLabel(raw) {
  if (!raw) return '—';
  const t = String(raw).split('(')[0].trim();
  const m = /^(\d{1,2}):(\d{2})/.exec(t);
  if (!m) return t;
  let h = Number(m[1]);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m[2]} ${ap}`;
}

export default function FreshnessChip({
  elementId,
  fallback,
  variant = 'dot', // 'dot' | 'label' | 'pill'
  label,
  style,
  // label variant only: print the two clocks beside the dot — "Latest data
  // Oct 2026 · checked Nov 9, 6:09 AM". Detail pop-ups use it (2026-11-09).
  showDates = false,
  // What the tooltip and screen-reader text call this feed. Defaults to
  // "Data refresh"; the ticker page names its daily price history so it is
  // not read as the stamp of the live price beside it (2026-12-28 check).
  title = 'Data refresh',
}) {
  const f = useFreshness(elementId, fallback);
  // Report this chip's on-screen grade to the site-wide header rollup, so the
  // header can never say "All feeds current" over a visible red chip. The key
  // is stable per mount (elementId + a per-instance id).
  const instanceId = useRef(null);
  if (instanceId.current == null) instanceId.current = `${elementId}#${Math.random().toString(36).slice(2, 8)}`; // synthetic-ok: per-mount registry key, never rendered as data
  useEffect(() => {
    // 'skipped' is deliberately NOT registered: the registry exists so the
    // header can never read "All feeds current" over a BROKEN chip, and a
    // producer that ran and declined to publish is not broken.
    if (f && !f.loading && (f.status === 'red' || f.status === 'amber' || f.status === 'green')) {
      registerMountedChip(instanceId.current, {
        elementId,
        status: f.status,
        label: f.label || elementId,
        reason: f.reason || null,
      });
    }
    return undefined;
  });
  useEffect(() => () => unregisterMountedChip(instanceId.current), []);
  const [hover, setHover] = useState(false);
  const [tipXY, setTipXY] = useState(null);
  const ref = useRef(null);

  // 'holding' = the producer ran on schedule and published nothing (Joe
  // 2026-10-02: "its not stale, the tool is working and hasnt found an idea
  // worth publishing"). Distinct from stale, which claims the producer failed.
  const status = f?.status === 'loading' ? 'checking'
    : f?.status === 'red' ? 'stale'
    : f?.status === 'amber' ? 'lagging'
    : f?.status === 'skipped' ? 'holding'
    : f?.status === 'green' ? 'fresh'
    : 'unknown';

  const color =
    status === 'stale'
      ? 'var(--mt-down)'
      : status === 'lagging'
        ? 'var(--mt-amber)'
        : status === 'fresh' || status === 'holding'
          ? 'var(--mt-up)'
          : 'var(--mt-ink-3)';

  // Joe directive 2026-05-27 — drop the "Fresh"/"Stale"/"Checking" word.
  // The colored dot already carries the status; the relative time is what's
  // useful. The word was redundant clutter. Kept for screen-reader aria-label
  // and the tooltip header only.
  const word = status === 'stale' ? 'Stale' : status === 'lagging' ? 'Lagging' : status === 'holding' ? 'No new publish' : status === 'fresh' ? 'Fresh' : status === 'checking' ? 'Checking' : 'Not tracked';
  // The relative "Nd ago" summary was retired 2026-11-02: on a monthly series
  // the count ran on the release calendar, so the ISM modal read "Fresh, as of
  // 1d ago" for a print dated Sep 30. The accessible summary and the tooltip
  // now name the two clocks separately — the latest data point's own date and
  // the last time the feed was checked — and never a relative count.
  // Joe 2026-06-23: data can never be more current than the pull that fetched
  // it. If a producer stamps the as-of ahead of its own run time (a forward-
  // dated reference calendar, or a midnight-UTC next-day stamp on an evening
  // pull), cap the displayed as-of at the last pull so the two timestamps never
  // read as an impossible pair.
  const _pullMs = Date.parse(f?.lastRefreshedAt || f?.lastGoodAt || '');
  const _asOfMs = (() => {
    const iso = f?.dataAsOf;
    if (!iso) return NaN;
    const str = String(iso);
    return Date.parse(str.length === 10 ? `${str}T20:00:00Z` : str);
  })();
  const asOfForDisplay =
    Number.isFinite(_pullMs) && Number.isFinite(_asOfMs) && _asOfMs > _pullMs
      ? (f?.lastRefreshedAt || f?.lastGoodAt)
      : f?.dataAsOf;
  const asOfExact = fmtAsOf(asOfForDisplay, f?.asOfCutoffEt, f?.cadence);
  const fetchedExact = fmtFetched(f?.lastRefreshedAt || f?.lastGoodAt);

  // Plain SLA line (Joe 2026-06-23: "just put what the SLA is"). The freshness
  // budget is the pull-clock SLA — how long after the job's last successful run
  // the chip allows before it reds. No "turns red if" phrasing; the chip is the
  // status, the line is the budget.
  const slaText = f?.slaHours > 0
    ? formatSlaDaysHours(f.slaHours)
    : (f?.status === 'unknown' ? 'reference \u2014 not time-graded' : '\u2014');

  const onEnter = () => {
    setHover(true);
    const el = ref.current;
    if (el) {
      const r = el.getBoundingClientRect();
      // Clamp center so the tooltip (maxWidth 320 → ~168px half-width incl.
      // margin) never overflows the viewport edge — fixes the chip tooltip
      // running off the right side of the screen.
      const HALF = 168;
      const cx = Math.max(HALF, Math.min(window.innerWidth - HALF, r.left + r.width / 2));
      // Flip the tooltip BELOW the chip whenever there isn't a full tooltip's
      // height of room above it (the 5-field chip is ~150px tall). Without this
      // the tooltip rendered above a modal-header chip ran off the top of the
      // screen and was unreadable (Joe 2026-06-03, Natural Gas modal).
      const below = r.top < 170;
      setTipXY({ x: cx, y: below ? r.bottom : r.top, below });
    }
  };
  const onLeave = () => {
    setHover(false);
    setTipXY(null);
  };

  const dot = (
    <span
      style={{
        display: 'inline-block',
        width: 6,
        height: 6,
        borderRadius: 'var(--r-50pct)',
        background: color,
        flexShrink: 0,
        verticalAlign: 'middle',
        boxShadow: hover ? `0 0 0 3px ${color}28` : 'none',
        transition: 'box-shadow var(--dur-120) ease-out',
      }}
    />
  );

  let inner;
  if (variant === 'dot') {
    inner = dot;
  } else if (variant === 'label') {
    inner = (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--sp-6)',
          fontSize: 'var(--v13-t2)',
          fontFamily: 'var(--mt-type-sans)',
          color: 'var(--mt-ink-2)',
        }}
      >
        {dot}
        {/* Joe 2026-06-22: no time-text next to freshness chips, site-wide.
            The colored dot carries status; full detail is in the hover tooltip.
            The exception is a detail pop-up (showDates), where the number on
            screen must name its own observation (LESSONS 9.33). */}
        {showDates && (
          <span className="mt-chip-dates">
            Latest data <b>{asOfExact}</b> · checked {fetchedExact}
          </span>
        )}
      </span>
    );
  } else {
    // pill — show the explicit label if a caller passed one (e.g. "29
    // indicators"), otherwise just the dot + relative time.
    inner = (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--sp-6)',
          fontSize: 'var(--v13-t1)',
          fontFamily: 'var(--mt-type-sans)',
          padding: 'var(--sp-3) var(--sp-8)',
          borderRadius: 'var(--r-999)',
          background:
            status === 'stale'
              ? 'color-mix(in oklab, var(--mt-down) 14%, transparent)'
              : status === 'lagging'
                ? 'color-mix(in oklab, var(--mt-amber) 14%, transparent)'
                : status === 'fresh' || status === 'holding'
                  ? 'color-mix(in oklab, var(--mt-up) 12%, transparent)'
                  : 'color-mix(in oklab, var(--mt-ink-3) 14%, transparent)',
          color,
          letterSpacing: '0.04em',
          fontWeight: 'var(--fw-400)',
        }}
      >
        {dot}
        {label && <span>{label}</span>}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      style={{ cursor: 'help', display: 'inline-flex', ...style }}
      aria-label={`${title}: ${word} · latest data ${asOfExact} · last checked ${fetchedExact}`}
    >
      {inner}
      {hover && tipXY &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: 'fixed',
              left: tipXY.x,
              top: tipXY.y + (tipXY.below ? 10 : -10),
              transform: tipXY.below ? 'translate(-50%,0)' : 'translate(-50%,-100%)',
              background: 'var(--mt-surface)',
              color: 'var(--mt-ink-0)',
              border: '1px solid var(--mt-line-1)',
              borderRadius: 'var(--r-8)',
              padding: 'var(--sp-10) var(--sp-12)',
              fontSize: 'var(--v13-t2)',
              lineHeight: 1.45,
              maxWidth: 320,
              fontFamily: 'var(--mt-type-sans)',
              boxShadow: 'var(--sh-28)',
              pointerEvents: 'none',
              zIndex: 100000,
            }}
          >
            {/* The five governance fields, in the spec's order and plain
                English. "As of" is the data's own date; "Last pull" is when the
                job actually ran — two different real timestamps, and As-of is
                never shown later than Last pull. "SLA" states the freshness
                budget (how long after the last successful pull the chip allows
                before it reds); the reason line below names what fired when red. */}
            {/* Says what the chip is about (2026-10-29): when the data was last
                refreshed — never whether an event has happened. */}
            <div style={{ color: 'var(--mt-ink-0)', fontWeight: 'var(--fw-600)', marginBottom: 'var(--sp-4)' }}>{title}</div>
            <ol style={{ margin: 0, paddingLeft: 'var(--sp-18)', color: 'var(--mt-ink-2)', lineHeight: 1.6 }}>
              <li><span style={{ color: 'var(--mt-ink-1)' }}>Source:</span> {f?.sourceVendor || '—'}</li>
              <li><span style={{ color: 'var(--mt-ink-1)' }}>Frequency:</span> {f?.cadenceLabel || freqLabel(f?.cadence, f?.calendar)}{' '}· fetch ~{etLabel(f?.scheduledFetchET)} ET</li>
              <li style={{ marginTop: 'var(--sp-2)' }}><span style={{ color: 'var(--mt-ink-1)' }}>Latest data:</span>{' '}<span style={{ color: 'var(--mt-ink-0)', fontWeight: 'var(--fw-600)' }}>{asOfExact}</span></li>
              <li><span style={{ color: 'var(--mt-ink-1)' }}>Last checked:</span>{' '}<span style={{ color: 'var(--mt-ink-0)', fontWeight: 'var(--fw-600)' }}>{fetchedExact}</span></li>
              <li><span style={{ color: 'var(--mt-ink-1)' }}>SLA:</span> {slaText}</li>
            </ol>
            {/* When red, say why right under the five fields (spec: "shows the
                reason if red"). Reason comes from the shared grade function. */}
            {/* 'holding' says why in neutral ink: the producer ran and chose
                not to publish, with its own reason and the run count. Rendered
                before the red branch so the two never collide. */}
            {status === 'holding' && f?.reason && (
              <div style={{
                marginTop: 'var(--sp-7)',
                paddingTop: 'var(--sp-7)',
                borderTop: '1px solid var(--mt-line-1)',
                color: 'var(--mt-ink-1)',
                fontSize: 'var(--v13-t2)',
                lineHeight: 1.4,
              }}>
                {f.reason}
              </div>
            )}
            {status === 'stale' && f?.reason && (
              <div style={{
                marginTop: 'var(--sp-7)',
                paddingTop: 'var(--sp-7)',
                borderTop: '1px solid var(--mt-line-1)',
                color: 'var(--mt-down)',
                fontSize: 'var(--v13-t2)',
                lineHeight: 1.4,
              }}>
                {f.reason}
              </div>
            )}
          </div>,
          document.body,
        )}
    </span>
  );
}

/* One labelled line in the chip tooltip. Shows an em-dash when the value is
   missing so every chip visibly carries all five governance fields. */
function TipRow({ label, value }) {
  return (
    <div style={{ color: 'var(--mt-ink-2)' }}>
      <span style={{ color: 'var(--mt-ink-1)' }}>{label}:</span>{' '}
      {value || '—'}
    </div>
  );
}
