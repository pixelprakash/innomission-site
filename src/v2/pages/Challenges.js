import React from 'react';
import { Link } from 'react-router-dom';
import { Accent, ArrowLink, Button } from '../../redesign/ui';
import { GlobeSketch, CityTrack, HeritageTrack, UpcycleSketch } from '../art';
import { CHALLENGE, TRACKS, CASE_STUDY } from '../content';

const ART = { city: CityTrack, heritage: HeritageTrack };

export default function Challenges() {
  return (
    <main id="main-content">
      <section className="v2-head">
        <div className="rd-wrap v2-head__grid">
          <div>
            <h1 className="rd-h1 rd-h1--page">Global Open <Accent>Innovation Challenges</Accent></h1>
            <p className="rd-lede rd-lede--lg">Mobilizing interdisciplinary students, designers, engineers, and startups worldwide to solve pressing sustainability, civic, and industry challenges.</p>
            <div className="rd-actions">
              <Button to="/contact?type=sponsor">Sponsor a Challenge</Button>
              <Button to="/challenges#past-impact" variant="outline">Explore Past Impact</Button>
            </div>
          </div>
          <GlobeSketch />
        </div>
        <nav className="rd-wrap v2-jump" aria-label="On this page">
          <Link to="/challenges#active">Active Challenges</Link>
          <Link to="/challenges#tracks">Circular Economy</Link>
          <Link to="/challenges#tracks">Urban &amp; Civic Tech</Link>
          <Link to="/challenges#past-impact">Past Impact</Link>
        </nav>
      </section>

      <section id="active" className="rd-section rd-section--flush" aria-labelledby="active-title">
        <div className="rd-wrap">
          <article className="v2-brief">
            <div>
              <p className="v2-status">{CHALLENGE.status}</p>
              <h2 id="active-title" className="rd-h2">{CHALLENGE.title}</h2>
              <p className="rd-body">{CHALLENGE.summary}</p>
              <div className="rd-actions"><Button to="/contact?type=student">Register Your Interest</Button></div>
            </div>
            <dl className="v2-ruled">
              {CHALLENGE.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </article>
        </div>
      </section>

      <section id="tracks" className="rd-section rd-section--cream2" aria-labelledby="tracks-title">
        <div className="rd-wrap">
          <h2 id="tracks-title" className="rd-h2">Thematic Challenge Tracks</h2>
          <div className="v2-tracks">
            {TRACKS.map((t) => {
              const Art = ART[t.art];
              return (
                <article key={t.title}>
                  <Art />
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <ArrowLink to="/contact?type=student">Ask about this track</ArrowLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="past-impact" className="rd-section" aria-labelledby="impact-title">
        <div className="rd-wrap">
          <h2 id="impact-title" className="rd-h2">Past Impact <Accent tone="teal">Showcase</Accent></h2>
          <article className="v2-case">
            <div className="v2-case__art">
              <UpcycleSketch />
              <p className="v2-case__motto">“Soul + Structure”</p>
            </div>
            <div>
              <h3>{CASE_STUDY.title}</h3>
              <p className="v2-feature__with">{CASE_STUDY.with}</p>
              <p className="v2-meta">{CASE_STUDY.meta}</p>
              <p>{CASE_STUDY.overview}</p>
              <ol className="v2-numbered">{CASE_STUDY.highlights.map((h) => <li key={h}>{h}</li>)}</ol>
            </div>
          </article>
        </div>
      </section>

      <section className="rd-section rd-section--tight">
        <div className="rd-wrap">
          <div className="v2-strip">
            <div>
              <h2>Have a real-world problem statement? Launch a co-branded challenge.</h2>
              <p>We design, market, mentor, and manage end-to-end innovation sprints for corporates, CSR foundations, universities, and government bodies.</p>
            </div>
            <Button to="/contact?type=sponsor" variant="coral">Request Challenge Sponsorship Deck</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
