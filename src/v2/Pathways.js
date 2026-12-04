import React, { useState } from 'react';
import { ArrowLink } from '../redesign/ui';
import { HOME } from './content';

/* ═══════════════════════════════════════════════
   "Find Your Pathway": the three institutions as
   overlapping circles, tied to the three pathways.
   Point at (or tab to) either side and its partner
   lights up.

   Circles are SVG; the words are real HTML placed by
   percentage, so they stay readable at every width.
   ═══════════════════════════════════════════════ */

const CIRCLES = [
  { name: 'Academia', cx: 225, cy: 200, fill: '#f6b3a5', label: { left: '26%', top: '31%' } },
  { name: 'Industry', cx: 375, cy: 200, fill: '#9fd8c8', label: { left: '74%', top: '31%' } },
  { name: 'Government', cx: 300, cy: 325, fill: '#f2d59a', label: { left: '50%', top: '80%' } },
];

/* what happens where two meet (wording drawn from the offerings) */
const MEETS = [
  { pair: 'Academia + Industry', text: 'Research bridges', pos: { left: '50%', top: '28%' }, of: [0, 1] },
  { pair: 'Academia + Government', text: 'Capacity building', pos: { left: '36.5%', top: '57%' }, of: [0, 2] },
  { pair: 'Industry + Government', text: 'Open challenges', pos: { left: '63.5%', top: '57%' }, of: [1, 2] },
];

export default function Pathways() {
  const [on, setOn] = useState(null);

  return (
    <div className="v2-pathways">
      <figure className={`v2-helix ${on !== null ? 'has-focus' : ''}`}>
        <div className="v2-helix__stage" onMouseLeave={() => setOn(null)}>
          <svg viewBox="0 0 600 520" aria-hidden="true" focusable="false">
            {CIRCLES.map((c, i) => (
              <circle key={c.name} cx={c.cx} cy={c.cy} r="150" fill={c.fill} className={`v2-helix__fill ${on === i ? 'is-on' : ''}`} onMouseEnter={() => setOn(i)} />
            ))}
            {CIRCLES.map((c, i) => (
              <circle key={c.name} cx={c.cx} cy={c.cy} r="150" className={`v2-helix__ring ${on === i ? 'is-on' : ''}`} />
            ))}
          </svg>

          {CIRCLES.map((c, i) => (
            <span key={c.name} className={`v2-helix__name ${on === i ? 'is-on' : ''}`} style={c.label} onMouseEnter={() => setOn(i)}>{c.name}</span>
          ))}
          {MEETS.map((m) => (
            <span key={m.pair} className={`v2-helix__meet ${on !== null && m.of.includes(on) ? 'is-on' : ''}`} style={m.pos} aria-hidden="true">{m.text}</span>
          ))}
          <span className="v2-helix__centre">Inno<br />Mission</span>
        </div>

        <figcaption>
          <ul>
            {MEETS.map((m) => <li key={m.pair}><span>{m.pair}</span> {m.text}</li>)}
          </ul>
        </figcaption>
      </figure>

      <ul className="v2-routes" onMouseLeave={() => setOn(null)}>
        {HOME.pathways.map((p, i) => (
          <li key={p.title} className={on === i ? 'is-on' : ''} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}>
            <h3><i style={{ background: CIRCLES[i].fill }} aria-hidden="true" />{p.title}</h3>
            <p>{p.text}</p>
            <ArrowLink to={p.to}>{p.action}</ArrowLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
