import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Accent, Button } from '../../redesign/ui';
import { HOME, OFFERINGS, STEPS } from '../content';
import { OFFER_ART } from '../art';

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

/* short names for the folder tabs: who you are, then what we do */
const TABS = {
  ux: ['Enterprises', 'Product & UX consulting'],
  academia: ['Universities', 'Research bridges'],
  government: ['Government', 'Civic programs'],
  sponsor: ['R&D & incubators', 'Startup advisory'],
};

const Tick = () => (
  <svg viewBox="0 0 24 22" aria-hidden="true" focusable="false"><path d="M3 12 C6 13 8 16 9.5 19 C12 12 16 6 22 3" /></svg>
);

/* One folder, four tabs. The header and footer link to /collaborate#<id>. */
function Offerings() {
  const { hash, key } = useLocation();
  const linked = OFFERINGS.findIndex((o) => `#${o.id}` === hash);
  const [on, setOn] = useState(Math.max(linked, 0));
  const tabs = useRef([]);

  useEffect(() => { if (linked >= 0) setOn(linked); }, [linked, key]);

  const onKeyDown = (e) => {
    const last = OFFERINGS.length - 1;
    const next = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOn(next);
    tabs.current[next].focus();
  };

  return (
    <div className={`v2-folder v2-folder--${OFFERINGS[on].id}`}>
      {OFFERINGS.map((o) => <span key={o.id} id={o.id} className="v2-folder__anchor" />)}
      <div className="v2-folder__tabs" role="tablist" aria-label="Who you are">
        {OFFERINGS.map((o, i) => {
          const Art = OFFER_ART[o.id];
          return (
            <button
              key={o.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${o.id}`}
              aria-controls={`panel-${o.id}`}
              aria-selected={on === i}
              tabIndex={on === i ? 0 : -1}
              className={`v2-folder__tab v2-folder--${o.id}`}
              onClick={() => setOn(i)}
              onKeyDown={onKeyDown}
            >
              <Art />
              <span><b>{TABS[o.id][0]}</b><small>{TABS[o.id][1]}</small></span>
            </button>
          );
        })}
      </div>
      {OFFERINGS.map((o, i) => (
        <div key={o.id} className="v2-folder__sheet" role="tabpanel" id={`panel-${o.id}`} aria-labelledby={`tab-${o.id}`} hidden={on !== i}>
          <div className="v2-folder__about">
            <h3>{o.name}</h3>
            <p className="v2-folder__for"><span>Best for</span> {o.bestFor}</p>
            <p className="v2-folder__scope">{o.scope}</p>
            <Button to={`/contact?type=${TYPE_FOR[o.id]}`}>Start this conversation</Button>
          </div>
          <div className="v2-folder__get">
            <h4>What you get</h4>
            <ul>{o.deliverables.map((d) => <li key={d}><Tick />{d}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}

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

      <section className="rd-section rd-section--cream2" aria-labelledby="ways-title">
        <div className="rd-wrap">
          <h2 id="ways-title" className="rd-h2">Four Ways to <Accent>Work Together</Accent></h2>
          <Offerings />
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
