import React, { useState } from 'react';
import { Accent, Button } from '../../redesign/ui';
import { PrototypeSketch, QUIZ_ART } from '../art';
import { PROGRAMS, MODULES, QUIZ, QUIZ_INTRO, OTHER_QUIZZES } from '../content';

const TABS = [
  ['all', 'All Programs'],
  ['student', 'Student Bootcamps'],
  ['executive', 'Executive Training'],
  ['quizzes', 'Interactive Quizzes'],
];

export default function Programs() {
  const [tab, setTab] = useState('all');
  const programs = PROGRAMS.filter((p) => tab === 'all' || p.group === tab);
  const Preview = QUIZ_ART.canteen;

  return (
    <main id="main-content">
      <section className="v2-head">
        <div className="rd-wrap v2-head__grid">
          <div>
            <h1 className="rd-h1 rd-h1--page">Programs &amp; <Accent>Trainings</Accent></h1>
            <p className="rd-lede rd-lede--lg">Practical, studio-tested training and interactive assessments designed to equip students, educators, and corporate teams with applied innovation skills.</p>
          </div>
          <PrototypeSketch />
        </div>
        <div className="rd-wrap">
          <div className="rd-filters v2-filters" role="group" aria-label="Show">
            {TABS.map(([v, label]) => (
              <button key={v} type="button" className={`rd-chip ${tab === v ? 'is-on' : ''}`} aria-pressed={tab === v} onClick={() => setTab(v)}>{label}</button>
            ))}
          </div>
        </div>
      </section>

      {tab !== 'quizzes' && (
        <section className="rd-section rd-section--flush" aria-labelledby="flagship-title">
          <div className="rd-wrap">
            <h2 id="flagship-title" className="rd-h2">Flagship Training Programs</h2>
            <div className="v2-specs">
              {programs.map((p) => (
                <article key={p.name} className="v2-spec">
                  <header>
                    <h3>{p.name}</h3>
                    <p className="v2-spec__format">{p.format}</p>
                  </header>
                  <div>
                    <h4>Who it is for</h4>
                    <p>{p.audience}</p>
                    <h4>What you work on</h4>
                    <p>{p.curriculum}</p>
                  </div>
                  <div>
                    <h4>What you leave with</h4>
                    <ul>{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                    <Button to={p.to} variant="outline">{p.action}</Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="v2-modules">
              <h2 className="rd-h3">Custom Institutional Modules</h2>
              {MODULES.map((m) => (
                <details key={m.name}>
                  <summary>{m.name}</summary>
                  <div className="v2-modules__body">
                    <p>{m.text}</p>
                    <img src={m.image} alt={m.alt} width="900" height="600" loading="lazy" />
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {(tab === 'all' || tab === 'quizzes') && (
        <section id="quizzes" className="rd-section rd-section--cream2" aria-labelledby="quizzes-title">
          <div className="rd-wrap">
            <div className="v2-lead">
              <h2 id="quizzes-title" className="rd-h2">Interactive Innovation <Accent tone="teal">Quizzes &amp; Diagnostics</Accent></h2>
              <p>{QUIZ_INTRO}</p>
            </div>

            <article className="v2-spark">
              <Preview label={QUIZ.questions[0].scene} />
              <div>
                <h3>{QUIZ.title}</h3>
                <p className="v2-meta">{QUIZ.meta} · Instant score</p>
                <p>{QUIZ.audience}. You spot a problem, question an assumption, build something cheap, and test it, one everyday scene at a time.</p>
                <Button to="/quiz">Start Quiz</Button>
              </div>
            </article>

            <ul className="v2-quizlist">
              {OTHER_QUIZZES.map((q) => (
                <li key={q.name}>
                  <div>
                    <h3>{q.name}</h3>
                    <p className="v2-meta">{q.meta}</p>
                  </div>
                  <p>{q.text}</p>
                  <Button to="/contact?type=student" variant="outline">{q.action}</Button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
