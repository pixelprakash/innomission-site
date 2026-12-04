import React from 'react';
import { Link } from 'react-router-dom';
import { Accent, ArrowLink, Button, PartnerLogos } from '../../redesign/ui';
import { HelixSketch, UpcycleSketch } from '../art';
import { HOME, PARTNERS, CASE_STUDY, QUIZ } from '../content';

export default function Home() {
  return (
    <main id="main-content">
      <section className="v2-hero">
        <div className="rd-wrap">
          <h1 className="rd-h1 v2-hero__title">
            {HOME.title[0]} <Accent>{HOME.title[1]}</Accent>
          </h1>
          <div className="v2-hero__row">
            <p>{HOME.intro}</p>
            <div className="rd-actions">
              <Button to="/programs">Explore Programs &amp; Quizzes</Button>
              <Button to="/challenges" variant="outline">Join Global Challenges</Button>
            </div>
          </div>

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

      <section className="rd-section rd-section--cream2" aria-labelledby="initiatives-title">
        <div className="rd-wrap">
          <h2 id="initiatives-title" className="rd-h2">Active &amp; Flagship Initiatives</h2>
          <div className="v2-initiatives">
            <article className="v2-feature">
              <div className="v2-feature__art"><UpcycleSketch /></div>
              <h3>{CASE_STUDY.title}</h3>
              <p className="v2-feature__with">{CASE_STUDY.with}</p>
              <p>A 48-hour circular economy design sprint uniting Fine Arts and Architecture students to transform urban, agricultural, and textile waste into functional prototypes.</p>
              <ArrowLink to="/challenges#past-impact">Read Impact Case Study</ArrowLink>
            </article>

            <div className="v2-initiatives__side">
              <article className="v2-teaser">
                <h3>Innovation Readiness Diagnostic</h3>
                <p>A 5-minute interactive assessment for students and teams to benchmark Design Thinking and problem-framing fluency.</p>
                <div className="v2-teaser__q">
                  <p>Opening soon. Try a question from our {QUIZ.title.replace('The ', '')}:</p>
                  <blockquote>“The canteen needs more tables.” What do you check first?</blockquote>
                  <Button to="/quiz">Start Free Quiz</Button>
                </div>
              </article>
              <article className="v2-teaser v2-teaser--line">
                <h3>Voices of Innovations &amp; ServDes’25</h3>
                <p>Unfiltered conversations with global design researchers, educators, and industry leaders.</p>
                <ArrowLink to="/inspire">Watch Episodes</ArrowLink>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="rd-section" aria-labelledby="pathways-title">
        <div className="rd-wrap">
          <div className="v2-pathhead">
            <h2 id="pathways-title" className="rd-h2">Find Your <Accent>Pathway</Accent></h2>
            <div className="v2-pathhead__art"><HelixSketch /></div>
          </div>
          <div className="v2-columns">
            {HOME.pathways.map((p) => (
              <article key={p.title}>
                <h3><Link to={p.to}>{p.title}</Link></h3>
                <p>{p.text}</p>
                <ArrowLink to={p.to}>{p.action}</ArrowLink>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
