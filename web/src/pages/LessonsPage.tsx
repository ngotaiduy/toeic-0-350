import { Link } from 'react-router-dom';
import { getAllLessons } from '../data/weeks';
import { SUPPLEMENTAL_RESOURCES } from '../data/resources';

export function LessonsPage() {
  const lessons = getAllLessons();
  const readyCount = lessons.filter((e) => e.lesson.status === 'ready').length;

  return (
    <div className="page">
      <p className="eyebrow">Lộ trình K3 · {lessons.length} buổi</p>
      <h1>Các buổi học</h1>
      <p className="lede">
        Đã mở {readyCount}/{lessons.length} buổi. Buổi đã có slide/BTVN sẽ mở lý thuyết và quiz trên
        web; buổi còn lại chờ tài liệu sau giờ học.
      </p>

      <ul className="exercise-list">
        {lessons.map(({ lesson }) => {
          const upcoming = lesson.status === 'upcoming';
          const totalQuestions = lesson.exercises.reduce(
            (sum, ex) => sum + ex.questions.length,
            0,
          );
          return (
            <li key={lesson.id} className="exercise-list__item">
              <div>
                <h3>{lesson.title}</h3>
                <p>{lesson.topic}</p>
                <p className="meta">
                  {upcoming
                    ? 'Chưa mở · chờ slide / BTVN'
                    : `${lesson.exercises.length} phần bài tập · ${totalQuestions} câu`}
                </p>
              </div>
              <Link
                className={upcoming ? 'btn btn--ghost' : 'btn btn--primary'}
                to={`/lesson/${lesson.id}`}
              >
                {upcoming ? 'Xem buổi' : 'Vào buổi học'}
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="panel">
        <h2>Nội dung bổ sung bài học</h2>
        <p className="panel__hint">
          Tài liệu từ vựng và flashcard bổ trợ song song với các buổi học trên lớp.
        </p>
        <ul className="exercise-list">
          {SUPPLEMENTAL_RESOURCES.map((res) => (
            <li key={res.id} className="exercise-list__item">
              <div>
                <h3>{res.title}</h3>
                <p>{res.description}</p>
                {res.topics && (
                  <p className="meta">
                    {res.topics.length} chủ đề: {res.topics.join(' · ')}
                  </p>
                )}
              </div>
              <a
                className="btn btn--ghost"
                href={res.url}
                target="_blank"
                rel="noreferrer"
              >
                {res.actionLabel}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
