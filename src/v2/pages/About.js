import React from 'react';
import { Accent, SectionHead } from '../../redesign/ui';
import { TEAM, initialsOf } from '../../utils/constants';
import { VennSketch } from '../art';
import Partner from '../Partner';
import { LinkedInIcon } from '../SocialIcons';
import { ABOUT, ADVISORY_PHOTOS } from '../content';

/* LinkedIn's own blue and "in" mark */
const LinkedInButton = ({ name, url }) => (
  <a className="rd-btn v2-linkedin" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Connect on LinkedIn with ${name} (opens in a new tab)`}>
    <LinkedInIcon />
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
                    {m.title && <p className="rd-person__title">{m.title}</p>}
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
