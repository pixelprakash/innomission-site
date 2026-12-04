import React from 'react';
import { Accent, ArrowLink, Button, PartnerLogos } from '../../redesign/ui';
import Pathways from '../Pathways';
import { SOCIAL_LINKS } from '../../utils/constants';
import { HOME, PARTNERS, STORIES } from '../content';

export default function Home() {
  return (
    <main id="main-content">
      <section className="v2-hero">
        <div className="rd-wrap v2-hero__band">
          <div>
            <h1 className="rd-h1 v2-hero__title">
              {HOME.title[0]} <Accent>{HOME.title[1]}</Accent>
            </h1>
            <div className="v2-hero__row">
              <p>{HOME.intro}</p>
              <div className="rd-actions">
                <Button to="/programs">Explore Programs &amp; Quizzes</Button>
                <Button to="/collaborate" variant="outline">Collaborate</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="rd-wrap">
          <figure className="v2-hero__figure">
            <img src="/media/hero.webp" width="2000" height="853" alt="Participants seated in groups while a facilitator with a microphone addresses the room" />
            <figcaption>“Empowering Art Education: Voices from the Ground” — a workshop in Hyderabad.</figcaption>
          </figure>
        </div>
      </section>

      <section className="v2-partners" aria-labelledby="partners-title">
        <div className="rd-wrap v2-partners__in">
          <h2 id="partners-title">Ecosystem and institutional partners</h2>
          <PartnerLogos names={PARTNERS} align="spread" />
        </div>
      </section>

      <section className="rd-section" aria-labelledby="pillars-title">
        <div className="rd-wrap">
          <div className="v2-lead">
            <h2 id="pillars-title" className="rd-h2">{HOME.pillarsTitle[0]} <Accent tone="teal">{HOME.pillarsTitle[1]}</Accent></h2>
            <p>{HOME.pillarsIntro}</p>
          </div>
          <ol className="v2-index">
            {HOME.pillars.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <div>
                  <p className="v2-index__focus">{p.focus}</p>
                  <p>{p.text}</p>
                </div>
                <ArrowLink to={p.to}>{p.action}</ArrowLink>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rd-section rd-section--cream2" aria-labelledby="stories-title">
        <div className="rd-wrap">
          <div className="rd-rowhead">
            <h2 id="stories-title" className="rd-h2">Stories from the <Accent tone="teal">community</Accent></h2>
            <ArrowLink href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Follow @inno_mission</ArrowLink>
          </div>
          <ul className="v2-stories">
            {STORIES.map((story) => (
              <li key={story.video}>
                <div className="rd-video">
                  <iframe src={`https://www.youtube.com/embed/${story.video}`} title={`${story.series}: ${story.title}`} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                </div>
                <h3>{story.series}</h3>
                <p className="v2-stories__title">{story.title}</p>
                <p className="v2-stories__who">{story.who}</p>
                <ArrowLink href={`https://www.youtube.com/playlist?list=${story.playlist}`} target="_blank" rel="noopener noreferrer" aria-label={`Watch the series: ${story.series} (opens in a new tab)`}>Watch the series</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rd-section" aria-labelledby="pathways-title">
        <div className="rd-wrap">
          <h2 id="pathways-title" className="rd-h2">Find Your <Accent>Pathway</Accent></h2>
          <Pathways />
        </div>
      </section>
    </main>
  );
}
