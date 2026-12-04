import React, { useEffect, useRef, useState } from 'react';
import './living-logo.css';

/* ═══════════════════════════════════════════════════════════════
   LIVING LOGO — the InnoMission figure as a person.

   Arrives     stands up, then waves hello once
   Notices     its head turns toward the visitor's pointer
   Hover /     waves; two companions walk in, they hold hands and cheer;
   focus / tap a bridge draws across them and an idea sparks where it meets
   Click       all three jump

   The mark is traced from public/logo.png (same 744×328 coordinates);
   the wordmark is taken straight from that file.
   ═══════════════════════════════════════════════════════════════ */

const HEAD = { cx: 344.5, cy: 33, rx: 16.5, ry: 17 };
const TORSO = 'M308 60 H379 L343.6 150.6 Z';
const LEG_L = 'M308 114 V178 H333.2 Z';
const LEG_R = 'M379 114 V178 H354.2 Z';
const ARM_L = 'M286.6 60 L287 178 H281 Z';
const ARM_R = 'M400.3 60 L406 178 H400 Z';

/* a companion: the same person, a little smaller, with arms of their own.
   The arm facing the centre takes a hand; the outer one cheers. */
const Companion = ({ side }) => (
  <g className={`ll-friend ll-friend--${side}`}>
    <g className="ll-walk">
      <g className="ll-friend__body">
        <ellipse className="ll-friend__head" {...HEAD} />
        <path d={TORSO} />
        <path d={LEG_L} />
        <path d={LEG_R} />
        <path className={`ll-pal ll-pal--l ${side === 'left' ? 'll-pal--cheer' : 'll-pal--hold'}`} d={ARM_L} />
        <path className={`ll-pal ll-pal--r ${side === 'left' ? 'll-pal--hold' : 'll-pal--cheer'}`} d={ARM_R} />
      </g>
    </g>
  </g>
);

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LivingLogo() {
  const svg = useRef(null);
  const gaze = useRef(null);
  const [on, setOn] = useState(false);
  const [hello, setHello] = useState(false);
  const [cheer, setCheer] = useState(false);

  // hover, keyboard focus and tap on the surrounding link
  useEffect(() => {
    const link = svg.current && svg.current.closest('a');
    if (!link || calm()) return undefined;
    let timer;
    let jump;
    const click = () => { clearTimeout(jump); setCheer(true); jump = setTimeout(() => setCheer(false), 700); };
    const enter = (e) => { if (e.pointerType !== 'touch') { clearTimeout(timer); setOn(true); } };
    const leave = (e) => { if (e.pointerType !== 'touch') setOn(false); };
    const focus = () => { if (link.matches(':focus-visible')) setOn(true); };
    const blur = () => setOn(false);
    const tap = (e) => {
      if (e.pointerType !== 'touch') return;
      clearTimeout(timer);
      setOn(true);
      timer = setTimeout(() => setOn(false), 3000);
    };
    const events = [['pointerenter', enter], ['pointerleave', leave], ['focus', focus], ['blur', blur], ['pointerdown', tap], ['click', click]];
    events.forEach(([n, f]) => link.addEventListener(n, f));
    return () => { clearTimeout(timer); clearTimeout(jump); events.forEach(([n, f]) => link.removeEventListener(n, f)); };
  }, []);

  // one wave of welcome, just after it has stood up
  useEffect(() => {
    if (calm()) return undefined;
    const start = setTimeout(() => setHello(true), 1500);
    const stop = setTimeout(() => setHello(false), 2800);
    return () => { clearTimeout(start); clearTimeout(stop); };
  }, []);

  // the head turns toward the pointer: it notices people
  useEffect(() => {
    if (calm() || !window.matchMedia('(hover: hover)').matches) return undefined;
    let frame = 0;
    let point;
    const turn = () => {
      frame = 0;
      if (!svg.current || !gaze.current) return;
      const box = svg.current.getBoundingClientRect();
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      const x = clamp((point.x - (box.left + box.width * 0.46)) / 320) * 13;
      const y = clamp((point.y - (box.top + box.height * 0.1)) / 320) * 4;
      gaze.current.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    const move = (e) => {
      point = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(turn);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);

  return (
    <svg ref={svg} className={`living-logo ${on ? 'is-on' : ''} ${hello ? 'is-hello' : ''} ${cheer ? 'is-cheer' : ''}`} viewBox="0 0 744 328" aria-hidden="true" focusable="false">
      {/* the bridge: drawn from each companion to the person */}
      <g className="ll-bridge">
        <path className="ll-bridge--left" d="M179 62 C196 10 262 0 318 24" pathLength="1" />
        <path className="ll-bridge--right" d="M509 62 C492 10 426 0 371 24" pathLength="1" />
      </g>

      {/* where the bridges meet, an idea lights up */}
      <g className="ll-spark">
        <path d="M344.5 -26 V-6 M317 -17 L329 -2 M372 -17 L360 -2" />
      </g>

      <Companion side="left" />
      <Companion side="right" />

      <g className="ll-person">
        <g className="ll-in ll-in--legs">
          <path d={LEG_L} />
          <path d={LEG_R} />
        </g>
        <g className="ll-in ll-in--torso">
          <path d={TORSO} />
        </g>
        <g className="ll-in ll-in--arms">
          <path className="ll-arm ll-arm--left" d={ARM_L} />
          <g className="ll-wave">
            <path className="ll-arm ll-arm--right" d={ARM_R} />
          </g>
        </g>
        <g className="ll-in ll-in--head">
          <g ref={gaze} className="ll-gaze">
            <ellipse className="ll-head" {...HEAD} />
          </g>
        </g>
      </g>

      {/* hands meeting */}
      <circle className="ll-clasp ll-clasp--left" cx="224.5" cy="161" r="7.5" />
      <circle className="ll-clasp ll-clasp--right" cx="463" cy="161" r="7.5" />

      {/* wordmark, cropped from the original artwork */}
      <svg x="0" y="218" width="744" height="96" viewBox="0 218 744 96">
        <image href="/logo.png" width="744" height="328" />
      </svg>
    </svg>
  );
}
