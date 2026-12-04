import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Accent, Button } from '../../redesign/ui';
import { HOME, OFFERINGS, STEPS } from '../content';

/* The three-way balance: choose a corner to see what it brings */
const NODES = [
  { key: 'Academia', path: 1, x: '50%', y: '8%', info: HOME.pathways[0] },
  { key: 'Industry', path: 0, x: '81%', y: '82%', info: HOME.pathways[1] },
  { key: 'Government', path: 2, x: '19%', y: '82%', info: HOME.pathways[2] },
];

function Balance() {
  const [on, setOn] = useState(0);
  return (
    <div className="v2-balance">
      <div className="v2-balance__stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 8 L81 82 L19 82 Z" />
          {[[50, 8], [81, 82], [19, 82]].map(([x, y], i) => (
            <line key={x} x1="50" y1="57" x2={x} y2={y} className={on === i ? 'is-on' : ''} />
          ))}
        </svg>
        <span className="v2-balance__centre">InnoMission</span>
        {NODES.map((n, i) => (
          <button key={n.key} type="button" aria-pressed={on === i} style={{ left: n.x, top: n.y }} className={on === i ? 'is-on' : ''} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
            {n.key}
          </button>
        ))}
      </div>
      <p className="v2-balance__note" aria-live="polite">{NODES[on].info.text}</p>
    </div>
  );
}

const TYPE_FOR = { ux: 'ux', academia: 'university', government: 'government', sponsor: 'sponsor' };

export default function Collaborate() {
  return (
    <main id="main-content">
      <section className="v2-head">
        <div className="rd-wrap v2-head__grid">
          <div>
            <h1 className="rd-h1 rd-h1--page">Collaborate With <Accent>InnoMission</Accent></h1>
            <p className="rd-lede rd-lede--lg">We co-create innovation capability, enterprise UX architecture, CSR-backed academic programs, and public-sector innovation sprints—building lasting internal strength rather than agency dependency.</p>
            <div className="rd-actions"><Button to="/contact?type=ux">Schedule a Strategy Call</Button></div>
          </div>
          <Balance />
        </div>
      </section>

      <section className="rd-section rd-section--cream2" aria-label="Partnership offerings">
        <div className="rd-wrap v2-offerings">
          <nav className="v2-offerings__index" aria-label="Offerings">
            {OFFERINGS.map((o) => <Link key={o.id} to={`/collaborate#${o.id}`}>{o.name}</Link>)}
          </nav>
          <div>
            {OFFERINGS.map((o) => (
              <article key={o.id} id={o.id} className="v2-offer">
                <h2>{o.name}</h2>
                <p className="v2-offer__for"><span>Best for</span> {o.bestFor}</p>
                <p>{o.scope}</p>
                <ul aria-label="Core deliverables">{o.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                <Button to={`/contact?type=${TYPE_FOR[o.id]}`} variant="outline">Start this conversation</Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rd-section" aria-labelledby="engage-title">
        <div className="rd-wrap">
          <h2 id="engage-title" className="rd-h2">How We <Accent tone="teal">Engage</Accent></h2>
          <ol className="v2-timeline">
            {STEPS.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="rd-actions rd-actions--center"><Button to="/contact?type=ux">Schedule a Strategy Call</Button></div>
        </div>
      </section>
    </main>
  );
}
