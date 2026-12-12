import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { WEEKS } from '../data/weeks';
import { WEEKLY_ROUTINE, WEEK1_CHECKLIST } from '../data/routine';
import { VOCAB_BANK } from '../data/vocab';
import { EXTRA_DRILLS } from '../data/extra-drills';
import { loadProgress } from '../lib/progress';

export function ProgressPage() {
  const [progress] = useState(loadProgress);

  const routineDone = useMemo(() => {
    const ids = WEEKLY_ROUTINE.flatMap((d) => d.items.map((i) => i.id));
    const done = ids.filter((id) => progress.checklist[id]).length;
    return { done, total: ids.length };
  }, [progress]);

  const checklistDone = WEEK1_CHECKLIST.filter((c) => progress.checklist[c.id]).length;
  const vocabKnown = VOCAB_BANK.filter((v) => progress.vocab[v.id] === 'known').length;
  const extraDone = EXTRA_DRILLS.filter((d) =>
    progress.attempts.some((a) => a.weekId === 'extra' && a.lessonId === d.id),
  ).length;

  return (
    <div className="page">
      <h1>Tiến độ học</h1>
      <p className="lede">BTVN, từ vựng, luyện mở rộng, lịch ngày và checklist tuần.</p>

      <section className="stats">
        <div className="stat">
          <p className="stat__label">Lịch tuần</p>
          <p className="stat__value">
            {routineDone.done}/{routineDone.total}
          </p>
        </div>
        <div className="stat">
          <p className="stat__label">Từ đã thuộc</p>
          <p className="stat__value">
            {vocabKnown}/{VOCAB_BANK.length}
          </p>
        </div>
        <div className="stat">
          <p className="stat__label">Bộ luyện thêm</p>
          <p className="stat__value">
            {extraDone}/{EXTRA_DRILLS.length}
          </p>
        </div>
        <div className="stat">
          <p className="stat__label">Checklist tuần 1</p>
          <p className="stat__value">
            {checklistDone}/{WEEK1_CHECKLIST.length}
          </p>
        </div>
      </section>

      {WEEKS.flatMap((week) =>
        week.lessons
          .filter((lesson) => lesson.status === 'ready')
          .map((lesson) => (
            <section className="panel" key={`${week.id}-${lesson.id}`}>
              <h2>
                {week.title} · {lesson.title}
              </h2>
              {lesson.exercises.length === 0 ? (
                <p className="panel__hint">Chưa có bài tập. Gửi BTVN sau buổi học để mở khóa.</p>
              ) : (
                <ul className="score-table">
                  {lesson.exercises.map((ex) => {
                    const attempt = progress.attempts.find(
                      (a) =>
                        a.weekId === week.id &&
                        a.lessonId === lesson.id &&
                        a.exerciseId === ex.id,
                    );
                    return (
                      <li key={ex.id}>
                        <span>{ex.title}</span>
                        <span>
                          {attempt ? (
                            <>
                              {attempt.score}/{attempt.total} (
                              {Math.round((attempt.score / attempt.total) * 100)}%)
                            </>
                          ) : (
                            'Chưa làm'
                          )}
                        </span>
                        <Link to={`/week/${week.id}/lesson/${lesson.id}/quiz/${ex.id}`}>
                          Làm
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          )),
      )}

      <section className="panel">
        <h2>Buổi chờ mở (3→12)</h2>
        <ul className="goal-list">
          {WEEKS.flatMap((week) =>
            week.lessons
              .filter((l) => l.status === 'upcoming')
              .map((l) => (
                <li key={`${week.id}-${l.id}`}>
                  <Link to={`/week/${week.id}/lesson/${l.id}`}>
                    {week.title} · {l.title}
                  </Link>
                </li>
              )),
          )}
        </ul>
      </section>

      <section className="panel">
        <h2>Lịch 2 giờ / ngày</h2>
        {WEEKLY_ROUTINE.map((day) => (
          <div key={day.day} className="day-block">
            <h3>{day.day}</h3>
            <ul className="routine-list">
              {day.items.map((item) => (
                <li key={item.id} className={progress.checklist[item.id] ? 'done' : ''}>
                  {progress.checklist[item.id] ? '✓ ' : '○ '}
                  {item.label} <em>{item.minutes}′</em>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          Đánh dấu hoàn thành tại <Link to="/">Trang chủ</Link>.
        </p>
      </section>

      {progress.part5Attempts.length > 0 && (
        <section className="panel">
          <h2>Lịch sử Part 5 / Mini mock</h2>
          <ul className="score-table">
            {[...progress.part5Attempts].reverse().slice(0, 10).map((a, i) => (
              <li key={`${a.completedAt}-${i}`}>
                <span>{a.exerciseId}</span>
                <span>
                  {a.score}/{a.total} · {new Date(a.completedAt).toLocaleString('vi-VN')}
                </span>
                <span />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
