import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../../redesign/ui';
import { QUIZ_ART } from '../art';
import { QUIZ } from '../content';

/* Scoring: 50 XP for taking part, +25 for the strongest innovator move.
   There are no "wrong" answers on screen. */
const XP_PLAY = 50;
const XP_BEST = 75;
const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const total = QUIZ.questions.length;
  const [step, setStep] = useState(-1);          // -1 intro, total = result
  const [answers, setAnswers] = useState([]);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const q = QUIZ.questions[step];
  const picked = answers[step];
  const answered = picked !== undefined;
  const xp = answers.reduce((sum, a, i) => sum + (a === QUIZ.questions[i].best ? XP_BEST : XP_PLAY), 0);
  const strongest = answers.filter((a, i) => a === QUIZ.questions[i].best).length;

  // move focus to the new screen's heading, for keyboard and screen-reader users
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo(0, 0);
    if (headingRef.current) headingRef.current.focus({ preventScroll: true });
  }, [step]);

  const go = (n) => { moved.current = true; setStep(n); };
  const choose = (i) => { if (!answered) setAnswers((a) => { const next = [...a]; next[step] = i; return next; }); };
  const restart = () => { setAnswers([]); setCopied(false); go(-1); };

  const share = async () => {
    const text = `I scored ${xp} XP on InnoMission's ${QUIZ.title}, with ${strongest} of ${total} strongest innovator moves. ${window.location.origin}/quiz`;
    try { await navigator.clipboard.writeText(text); setCopied(true); } catch (e) { window.prompt('Copy your result:', text); }
  };

  if (step === -1) {
    return (
      <main id="main-content" className="v2-quiz">
        <div className="rd-wrap v2-quiz__col">
          <h1 className="rd-h1 rd-h1--page" ref={headingRef} tabIndex={-1}>{QUIZ.title}</h1>
          <p className="rd-lede">{QUIZ.meta}. For {QUIZ.audience.toLowerCase().replace('undergraduate students — ', 'undergraduates in ')}.</p>
          <ol className="v2-arc">{QUIZ.arc.map((a) => <li key={a}>{a}</li>)}</ol>
          <p className="rd-body">No exam nerves. Every answer teaches you something, and you earn XP just for playing.</p>
          <div className="rd-actions"><Button onClick={() => go(0)}>Begin</Button></div>
        </div>
      </main>
    );
  }

  if (step === total) {
    return (
      <main id="main-content" className="v2-quiz">
        <div className="rd-wrap v2-quiz__col">
          <div className="v2-result">
            <h1 ref={headingRef} tabIndex={-1}>You earned {xp} XP</h1>
            <p>{strongest} of {total} strongest innovator moves, across the whole journey.</p>
          </div>
          <h2 className="rd-h3">Your journey, stage by stage</h2>
          <ol className="v2-recap">
            {QUIZ.questions.map((item, i) => (
              <li key={item.stage}>
                <h3>{item.stage}</h3>
                <p className="v2-meta">{answers[i] === item.best ? 'You made the strongest move' : `Strongest move: ${item.options[item.best]}`}</p>
                <p>{item.insight}</p>
              </li>
            ))}
          </ol>
          <div className="rd-actions">
            <Button to="/programs">See programs that build these skills</Button>
            <Button variant="outline" onClick={share}>{copied ? 'Copied' : 'Copy my result'}</Button>
            <Button variant="ghost" onClick={restart}>Play again</Button>
          </div>
        </div>
      </main>
    );
  }

  const Scene = QUIZ_ART[q.art];
  return (
    <main id="main-content" className="v2-quiz">
      <div className="rd-wrap v2-quiz__col">
        <div className="v2-quiz__bar">
          <p>{step + 1} of {total} · {q.stage}</p>
          <p className="v2-xp" aria-live="polite">{xp} XP</p>
        </div>
        <div className="v2-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answers.length} aria-label="Questions answered">
          {QUIZ.questions.map((item, i) => <span key={item.stage} className={i < answers.length ? 'is-done' : i === step ? 'is-now' : ''} />)}
        </div>

        <Scene label={q.scene} />
        <h1 className="v2-quiz__prompt" ref={headingRef} tabIndex={-1}>{q.prompt}</h1>

        <ul className="v2-options">
          {q.options.map((opt, i) => {
            const cls = [answered && i === q.best ? 'is-best' : '', picked === i ? 'is-picked' : ''].join(' ');
            return (
              <li key={opt}>
                <button type="button" className={cls} aria-pressed={picked === i} aria-disabled={answered} onClick={() => choose(i)}>
                  <span aria-hidden="true">{LETTERS[i]}</span>
                  <span>
                    {opt}
                    {answered && i === q.best && <em>Strongest innovator move</em>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite">
          {answered && (
            <div className="v2-insight">
              <p className="v2-insight__xp">+{picked === q.best ? XP_BEST : XP_PLAY} XP</p>
              <p>{q.insight}</p>
              <Button onClick={() => go(step + 1)}>{step === total - 1 ? 'See my result' : 'Next scene'}</Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
