/* Tip — portal-rendered hover tooltip.
   Replaces every "static caption" use case across the redesign. Wrap a
   child; show floating tip with rich content on hover. Portal-rendered to
   body so card overflow can't clip it.
   Ported from site-overhaul prototype shared.jsx. */

import React, { useState, useRef, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';

export default function Tip({
  children,
  content,
  side = 'top',
  bare = false,
  block = false,
}) {
  const [hover, setHover] = useState(false);
  const [xy, setXY] = useState(null);
  const ref = useRef(null);
  const tipId = useId();
  /* 2026-12-21 weekly check ("missing tooltips"): the tip opened on a mouse
     hover only. A tap on a phone showed nothing, the keyboard could not reach
     it, and a screen reader heard no text. A tap or Enter now toggles it, it
     takes keyboard focus, and its words are attached to the trigger for
     assistive technology even while it is closed. A tap anywhere else, a
     scroll or Escape closes it. */
  useEffect(() => {
    if (!hover) return undefined;
    const close = (e) => { if (e.type === 'keydown' && e.key !== 'Escape') return; if (e.type === 'pointerdown' && ref.current?.contains(e.target)) return; setHover(false); };
    document.addEventListener('pointerdown', close, true);
    document.addEventListener('keydown', close);
    window.addEventListener('scroll', close, true);
    return () => {
      document.removeEventListener('pointerdown', close, true);
      document.removeEventListener('keydown', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [hover]);

  const enter = () => {
    setHover(true);
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    // Clamp the center-anchored tooltip so it never runs off either edge of
    // the viewport (maxWidth 280 → ~144px half-width incl. margin).
    const HALF = 144;
    const clampC = (x) => Math.max(HALF, Math.min(window.innerWidth - HALF, x));
    if (side === 'right') setXY({ x: r.right + 8, y: r.top + r.height / 2, side });
    else if (side === 'left') setXY({ x: r.left - 8, y: r.top + r.height / 2, side });
    else if (side === 'bottom') setXY({ x: clampC(r.left + r.width / 2), y: r.bottom + 6, side });
    else setXY({ x: clampC(r.left + r.width / 2), y: r.top - 6, side: 'top' });
  };

  const tr = {
    top: 'translate(-50%, -100%)',
    bottom: 'translate(-50%, 0)',
    right: 'translate(0, -50%)',
    left: 'translate(-100%, -50%)',
  };

  return (
    <>
      <span
        ref={ref}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') enter(); }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(false); }}
        onFocus={enter}
        onBlur={() => setHover(false)}
        onClick={(e) => { if (!content) return; e.stopPropagation(); enter(); }}
        onKeyDown={(e) => { if (content && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (hover) setHover(false); else enter(); } }}
        tabIndex={content ? 0 : undefined}
        aria-describedby={content ? tipId : undefined}
        style={{
          display: block ? 'block' : 'inline-flex',
          cursor: 'help',
          borderBottom: bare
            ? 'none'
            : '1px dotted color-mix(in oklab, currentColor 35%, transparent)',
        }}
      >
        {children}
        {content && !hover && <span id={tipId} hidden>{content}</span>}
      </span>
      {hover && xy && content && createPortal(
        <div
          id={tipId}
          role="tooltip"
          style={{
            position: 'fixed',
            left: xy.x,
            top: xy.y,
            transform: tr[xy.side] || tr.top,
            background: 'var(--mt-tip-bg, var(--mt-surface))',
            color: 'var(--mt-ink-0)',
            border: '1px solid var(--mt-tip-line, var(--mt-line-1))',
            borderRadius: 'var(--r-8)',
            padding: 'var(--sp-8) var(--sp-10)',
            fontSize: 'var(--v13-t2)',
            lineHeight: 1.5,
            maxWidth: 280,
            fontFamily: 'var(--mt-type-sans)',
            boxShadow: 'var(--sh-29)',
            pointerEvents: 'none',
            zIndex: 100000,
          }}
        >
          {content}
        </div>,
        document.body,
      )}
    </>
  );
}
