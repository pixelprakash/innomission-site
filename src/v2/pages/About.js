import React from 'react';
import { Accent, SectionHead } from '../../redesign/ui';
import { TEAM, initialsOf } from '../../utils/constants';
import { VennSketch } from '../art';
import Partner from '../Partner';
import { ABOUT, ADVISORY_PHOTOS } from '../content';

/* LinkedIn's own blue and "in" mark */
const LinkedInButton = ({ name, url }) => (
  <a className="rd-btn v2-linkedin" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Connect on LinkedIn with ${name} (opens in a new tab)`}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
    Connect on LinkedIn
  </a>
);

export default function About() {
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

      <section id="team" className="rd-section" aria-labelledby="board-title">
        <div className="rd-wrap">
          <SectionHead id="board-title" align="center" title={<>Advisory <Accent tone="teal">Board</Accent></>} />
          <ul className="rd-team v2-board">
            {TEAM.advisory.map((m) => {
              const photo = ADVISORY_PHOTOS[m.name] || m.photo;
              return (
                <li key={m.name}>
                  <article className="rd-person">
                    <div className="rd-avatar" aria-hidden={photo ? undefined : 'true'}>
                      {photo ? <img src={photo} alt={m.name} loading="lazy" /> : initialsOf(m.name)}
                    </div>
                    <h3>{m.name}</h3>
                    {m.url && <LinkedInButton name={m.name} url={m.url} />}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Partner />
    </main>
  );
}
