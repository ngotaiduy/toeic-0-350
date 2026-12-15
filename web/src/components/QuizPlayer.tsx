import { useEffect, useMemo, useRef, useState } from 'react';
import type { Question, WrongAnswerRecord } from '../types';
import { recordAttempt, recordPart5Attempt, upsertWrongAnswers } from '../lib/progress';

interface QuizPlayerProps {
  weekId: string;
  lessonId?: string;
  exerciseId: string;
  title: string;
  questions: Question[];
  mode?: 'week' | 'part5' | 'mock';
  timedSeconds?: number;
  onFinished?: (score: number, total: number) => void;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function getCorrectAnswer(q: Question): string {
  return q.answer;
}

function isAnswerCorrect(q: Question, user: string): boolean {
  const normalized = normalize(user);
  if (!normalized) return false;
  if (normalized === normalize(getCorrectAnswer(q))) return true;
  if (q.type === 'fillBlank' && q.accept?.some((a) => normalize(a) === normalized)) {
    return true;
  }
  return false;
}

export function QuizPlayer({
  weekId,
  lessonId = 'general',
  exerciseId,
  title,
  questions,
  mode = 'week',
  timedSeconds,
  onFinished,
}: QuizPlayerProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(timedSeconds ?? null);
  const [timerStarted, setTimerStarted] = useState(false);
  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  const onFinishedRef = useRef(onFinished);

  useEffect(() => {
    submittedRef.current = submitted;
  }, [submitted]);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    onFinishedRef.current = onFinished;
  }, [onFinished]);

  useEffect(() => {
    if (!timedSeconds || !timerStarted || submitted) return;

    const startedAt = Date.now();
    const id = window.setInterval(() => {
      const left = timedSeconds - Math.floor((Date.now() - startedAt) / 1000);
      if (left <= 0) {
        window.clearInterval(id);
        setSecondsLeft(0);
        if (!submittedRef.current) {
          finishQuiz(answersRef.current);
        }
      } else {
        setSecondsLeft(left);
      }
    }, 250);

    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timedSeconds, timerStarted, submitted]);

  const score = useMemo(() => {
    if (!submitted) return 0;
    return questions.reduce((acc, q) => {
      const user = answers[q.id] ?? '';
      return acc + (isAnswerCorrect(q, user) ? 1 : 0);
    }, 0);
  }, [submitted, answers, questions]);

  function finishQuiz(finalAnswers: Record<string, string>) {
    if (submittedRef.current) return;

    submittedRef.current = true;
    setSubmitted(true);

    const wrong: WrongAnswerRecord[] = [];
    let correctCount = 0;

    for (const q of questions) {
      const user = finalAnswers[q.id] ?? '';
      const correct = getCorrectAnswer(q);
      if (isAnswerCorrect(q, user)) {
        correctCount += 1;
      } else {
        let promptText = q.prompt;
        if (q.type === 'cu') promptText = `${q.noun} (C/U)`;
        else if (q.type === 'plural') promptText = `${q.singular} → ?`;
        else if (q.type === 'wordForm' || q.type === 'mcq' || q.type === 'fillBlank') {
          promptText = q.sentence;
        }

        wrong.push({
          questionId: q.id,
          weekId,
          prompt: promptText,
          userAnswer: user || '(trống)',
          correctAnswer: correct,
          explanation: q.explanation,
          savedAt: new Date().toISOString(),
        });
      }
    }

    if (wrong.length) upsertWrongAnswers(wrong);

    const attempt = {
      weekId,
      lessonId,
      exerciseId,
      score: correctCount,
      total: questions.length,
      completedAt: new Date().toISOString(),
    };

    if (mode === 'week') recordAttempt(attempt);
    else recordPart5Attempt(attempt);

    onFinishedRef.current?.(correctCount, questions.length);
  }

  function setAnswer(questionId: string, value: string) {
    if (submitted) return;
    if (timedSeconds && !timerStarted) setTimerStarted(true);
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function reset() {
    submittedRef.current = false;
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(timedSeconds ?? null);
    setTimerStarted(false);
  }

  return (
    <section className="quiz">
      <div className="quiz__head">
        <h2 className="quiz__title">{title}</h2>
        {timedSeconds != null && (
          <p className="quiz__timer" aria-live="polite">
            {timerStarted
              ? `Còn ${Math.floor((secondsLeft ?? 0) / 60)}:${String((secondsLeft ?? 0) % 60).padStart(2, '0')}`
              : `Giới hạn ${Math.floor(timedSeconds / 60)} phút — bắt đầu khi chọn đáp án`}
          </p>
        )}
      </div>

      <ol className="quiz__list">
        {questions.map((q, index) => {
          const user = answers[q.id] ?? '';
          const correct = getCorrectAnswer(q);
          const isCorrect = submitted && isAnswerCorrect(q, user);
          const isWrong = submitted && !isAnswerCorrect(q, user);

          return (
            <li
              key={q.id}
              className={`quiz-item${isCorrect ? ' quiz-item--correct' : ''}${isWrong ? ' quiz-item--wrong' : ''}`}
            >
              <p className="quiz-item__prompt">
                <span className="quiz-item__num">{index + 1}.</span>{' '}
                {q.type === 'cu' && (
                  <>
                    <strong>{q.noun}</strong> → Countable (C) hay Uncountable (U)?
                  </>
                )}
                {q.type === 'wordForm' && q.sentence}
                {q.type === 'plural' && (
                  <>
                    Viết số nhiều của <strong>{q.singular}</strong>
                  </>
                )}
                {q.type === 'mcq' && q.sentence}
                {q.type === 'fillBlank' && (
                  <>
                    {q.sentence}
                    {q.hint ? (
                      <>
                        {' '}
                        <em className="meta">({q.hint})</em>
                      </>
                    ) : null}
                  </>
                )}
              </p>

              {q.type === 'cu' && (
                <div className="quiz-item__choices" role="group" aria-label={`Câu ${index + 1}`}>
                  {(['C', 'U'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice${user === opt ? ' choice--selected' : ''}`}
                      onClick={() => setAnswer(q.id, opt)}
                      disabled={submitted}
                    >
                      {opt === 'C' ? 'C — Countable' : 'U — Uncountable'}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'wordForm' && (
                <div className="quiz-item__choices" role="group" aria-label={`Câu ${index + 1}`}>
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice${user === opt ? ' choice--selected' : ''}`}
                      onClick={() => setAnswer(q.id, opt)}
                      disabled={submitted}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'plural' && (
                <label className="quiz-item__input">
                  <span className="visually-hidden">Đáp án số nhiều</span>
                  <input
                    type="text"
                    value={user}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                    disabled={submitted}
                    placeholder="Nhập số nhiều…"
                    autoComplete="off"
                  />
                </label>
              )}

              {q.type === 'mcq' && (
                <div className="quiz-item__choices" role="group" aria-label={`Câu ${index + 1}`}>
                  {q.options.map((opt, i) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice${user === opt ? ' choice--selected' : ''}`}
                      onClick={() => setAnswer(q.id, opt)}
                      disabled={submitted}
                    >
                      {String.fromCharCode(65 + i)}. {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'fillBlank' && (
                <label className="quiz-item__input">
                  <span className="visually-hidden">Đáp án dạng từ</span>
                  <input
                    type="text"
                    value={user}
                    onChange={(e) => setAnswer(q.id, e.target.value)}
                    disabled={submitted}
                    placeholder="Nhập dạng từ đúng…"
                    autoComplete="off"
                  />
                </label>
              )}

              {submitted && (
                <p className="quiz-item__explain">
                  {isCorrect ? 'Đúng. ' : `Sai. Đáp án: ${correct}. `}
                  {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="quiz__actions">
        {!submitted ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => finishQuiz(answersRef.current)}
          >
            Nộp bài
          </button>
        ) : (
          <>
            <p className="quiz__score">
              Kết quả: <strong>
                {score}/{questions.length}
              </strong>{' '}
              ({Math.round((score / questions.length) * 100)}%)
            </p>
            <button type="button" className="btn btn--ghost" onClick={reset}>
              Làm lại
            </button>
          </>
        )}
      </div>
    </section>
  );
}
