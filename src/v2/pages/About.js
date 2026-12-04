import React from 'react';
import { Accent, ArrowLink } from '../../redesign/ui';
import { initialsOf } from '../../utils/constants';
import { VennSketch } from '../art';
import Partner from '../Partner';
import { ABOUT } from '../content';

export default function About() {
  const f = ABOUT.founder;
  return (
    <main id="main-content">
      <section className="v2-head v2-head--statement">
        <div className="rd-wrap">
          <h1 className="rd-h1">A Practice and a <Accent>School of Thought</Accent></h1>
          <p className="rd-lede rd-lede--lg">{ABOUT.intro}</p>
        </div>
      </section>

      <section className="rd-section rd-section--flush">
        <div className="rd-wrap v2-statements">
          <article>
            <h2>Mission</h2>
            <p>{ABOUT.mission}</p>
          </article>
          <article>
            <h2>Vision</h2>
            <p>{ABOUT.vision}</p>
          </article>
        </div>
      </section>

      <section className="rd-section rd-section--cream2" aria-labelledby="distinct-title">
        <div className="rd-wrap rd-split">
          <VennSketch />
          <div>
            <h2 id="distinct-title" className="rd-h2">Our Institutional <Accent tone="teal">Distinction</Accent></h2>
            <p className="rd-body">{ABOUT.distinction}</p>
          </div>
        </div>
      </section>

      <section id="team" className="rd-section" aria-labelledby="lead-title">
        <div className="rd-wrap v2-founder">
          <div className="v2-founder__portrait">
            {f.photo ? <img src={f.photo} alt={f.name} /> : <span aria-hidden="true">{initialsOf(f.name)}</span>}
          </div>
          <div>
            <h2 id="lead-title" className="rd-h2">{f.name}</h2>
            <p className="v2-founder__role">{f.role}</p>
            <dl className="v2-ruled">
              {f.credentials.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <ArrowLink href={f.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</ArrowLink>
            <p className="v2-founder__note">{ABOUT.governance}</p>
          </div>
        </div>
      </section>

      <Partner />
    </main>
  );
}
