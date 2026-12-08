import { Link, useParams } from 'react-router-dom';
import { getWeek } from '../data/weeks';
import { getBestScore } from '../lib/progress';

export function WeekPage() {
  const { weekId = '' } = useParams();
  const week = getWeek(weekId);

  if (!week) {
    return (
      <div className="page">
        <h1>Không tìm thấy tuần học</h1>
        <Link to="/">Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="page week">
      <p className="eyebrow">Tuần {week.number}</p>
      <h1>{week.title}</h1>
      <p className="lede">{week.summary}</p>

      <section className="panel">
        <h2>2 buổi trong tuần</h2>
        <p className="panel__hint">Sau mỗi buổi học sẽ có BTVN riêng trên web.</p>
        <ul className="exercise-list">
          {week.lessons.map((lesson) => {
            const doneCount = lesson.exercises.filter((ex) =>
              getBestScore(week.id, lesson.id, ex.id),
            ).length;
            const upcoming = lesson.status === 'upcoming';

            return (
              <li key={lesson.id} className="exercise-list__item">
                <div>
                  <h3>
                    {lesson.title}{' '}
                    <span className="meta">
                      {upcoming ? '· Chờ BTVN' : '· Đã có BTVN'}
                    </span>
                  </h3>
                  <p>{lesson.topic}</p>
                  <p className="meta">
                    {upcoming
                      ? 'Gửi link Google Doc sau buổi học để mở khóa quiz'
                      : `${doneCount}/${lesson.exercises.length} bài đã làm`}
                  </p>
                </div>
                <Link
                  className="btn btn--primary"
                  to={`/week/${week.id}/lesson/${lesson.id}`}
                >
                  {upcoming ? 'Xem chỗ chờ' : 'Vào buổi học'}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
