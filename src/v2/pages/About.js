import React from 'react';
import { Accent, SectionHead } from '../../redesign/ui';
import { TEAM, PROCESS_STEPS, initialsOf } from '../../utils/constants';
import Partner from '../Partner';
import { LinkedInIcon } from '../SocialIcons';
import { ABOUT, ADVISORY_PHOTOS } from '../content';
import { BridgeSketch } from '../art';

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
      <section className="v2-head">
        <div className="rd-wrap v2-head__grid">
          <div>
            <h1 className="rd-h1 rd-h1--page">A Practice and a <Accent>School of Thought</Accent></h1>
            <p className="rd-lede rd-lede--lg">{ABOUT.intro}</p>
          </div>
          <BridgeSketch />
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

      <section id="process" className="rd-section rd-section--cream2" aria-labelledby="process-title">
        <div className="rd-wrap">
          <SectionHead id="process-title" title={<>From first conversation to <Accent tone="teal">lasting impact</Accent></>} />
          <ol className="rd-steps">
            {PROCESS_STEPS.map((s) => (
              <li key={s.step}>
                <span className="rd-steps__num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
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
                    {m.detail && <p className="rd-person__title">{m.detail}</p>}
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
