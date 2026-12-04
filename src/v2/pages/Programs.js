import React, { useState } from 'react';
import { Accent, Button } from '../../redesign/ui';
import { QUIZ_ART } from '../art';
import PhotoViewer from '../PhotoViewer';
import { PROGRAMS, MODULES, QUIZ, QUIZ_INTRO, OTHER_QUIZZES } from '../content';

const TABS = [
  ['all', 'All Programs'],
  ['student', 'Student Bootcamps'],
  ['executive', 'Executive Training'],
  ['quizzes', 'Interactive Quizzes'],
];

/* public/media/programs/workshop-<name>.webp. The first is shown large (4:3),
   the rest as a row of small prints (3:2). */
const PHOTOS = [
  ['lead', 792, 594, 'A facilitator guiding three participants working over printed sheets and sticky notes'],
  ['1', 900, 600, 'A round-table discussion over sticky notes and handwritten sheets, with other groups working behind'],
  ['2', 900, 600, 'Five participants passing sticky notes across a shared chart'],
  ['3', 900, 600, 'A group writing notes and talking through printed worksheets'],
  ['4', 900, 600, 'Participants arranging coloured notes on a large sheet while others look on'],
];

const SLIDES = PHOTOS.map(([name, , , alt]) => ({
  src: `/media/programs/full-${name}.webp`,
  thumb: `/media/programs/workshop-${name}.webp`,
  alt,
}));

export default function Programs() {
  const [photo, setPhoto] = useState(null);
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
          <ul className="v2-prints" aria-label="Photos from our workshops">
            {PHOTOS.map(([name, width, height, alt], i) => (
              <li key={name}>
                <button type="button" aria-haspopup="dialog" aria-label={`Enlarge photo ${i + 1} of ${PHOTOS.length}: ${alt}`} onClick={() => setPhoto(i)}>
                  <img src={`/media/programs/workshop-${name}.webp`} width={width} height={height} alt="" />
                  {i === 0 && <span className="v2-prints__hint" aria-hidden="true">View {PHOTOS.length} photos</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoViewer photos={SLIDES} index={photo} onIndex={setPhoto} label="Workshop photos" />

      <div className="rd-wrap v2-below">
        <div className="v2-segments" role="group" aria-label="Show">
          {TABS.map(([v, label]) => (
            <button key={v} type="button" aria-pressed={tab === v} onClick={() => setTab(v)}>{label}</button>
          ))}
        </div>
      </div>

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
                    <img src={m.image} alt={m.alt} width={m.width || 900} height={m.height || 600} loading="lazy" style={{ objectPosition: m.position }} />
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
