import { Link, useParams } from 'react-router-dom';
import { getLesson, getWeek } from '../data/weeks';
import { getBestScore } from '../lib/progress';

export function LessonPage() {
  const { weekId = '', lessonId = '' } = useParams();
  const week = getWeek(weekId);
  const lesson = getLesson(weekId, lessonId);

  if (!week || !lesson) {
    return (
      <div className="page">
        <h1>Không tìm thấy buổi học</h1>
        <Link to="/">Về trang chủ</Link>
      </div>
    );
  }

  const upcoming = lesson.status === 'upcoming';

  return (
    <div className="page week">
      <p className="eyebrow">
        <Link to={`/week/${week.id}`}>← {week.title}</Link> · Buổi {lesson.number}
      </p>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.topic}</p>

      <section className="panel">
        <h2>Mục tiêu buổi học</h2>
        <ul className="goal-list">
          {lesson.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Lý thuyết ngắn</h2>
        {lesson.theory.map((block) => (
          <article key={block.title} className="theory-block">
            <h3>{block.title}</h3>
            <ul>
              {block.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>BTVN sau buổi học</h2>
        {upcoming || lesson.exercises.length === 0 ? (
          <p>
            Chưa có BTVN buổi {lesson.number}. Sau giờ học, gửi link Google Doc — mình sẽ
            thêm quiz + giải thích vào đây.
          </p>
        ) : (
          <ul className="exercise-list">
            {lesson.exercises.map((ex) => {
              const best = getBestScore(week.id, lesson.id, ex.id);
              return (
                <li key={ex.id} className="exercise-list__item">
                  <div>
                    <h3>{ex.title}</h3>
                    <p>{ex.instruction}</p>
                    <p className="meta">
                      {ex.questions.length} câu
                      {best
                        ? ` · Điểm tốt nhất: ${best.score}/${best.total}`
                        : ' · Chưa làm'}
                    </p>
                  </div>
                  <Link
                    className="btn btn--primary"
                    to={`/week/${week.id}/lesson/${lesson.id}/quiz/${ex.id}`}
                  >
                    Làm BTVN
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
