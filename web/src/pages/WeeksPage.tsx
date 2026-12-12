import { Link } from 'react-router-dom';
import { WEEKS } from '../data/weeks';

export function WeeksPage() {
  return (
    <div className="page">
      <p className="eyebrow">Lộ trình K3 · 6 tuần · 12 buổi</p>
      <h1>Các tuần học</h1>
      <p className="lede">
        Mỗi tuần 2 buổi. Buổi đã có slide/BTVN sẽ mở quiz trên web; buổi còn lại chờ tài liệu sau giờ
        học.
      </p>

      <ul className="exercise-list">
        {WEEKS.map((week) => {
          const readyCount = week.lessons.filter((l) => l.status === 'ready').length;
          return (
            <li key={week.id} className="exercise-list__item">
              <div>
                <h3>{week.title}</h3>
                <p>{week.summary}</p>
                <p className="meta">
                  {week.lessons.map((l) => l.title).join(' · ')}
                  {' · '}
                  {readyCount}/{week.lessons.length} buổi đã mở
                </p>
              </div>
              <Link className="btn btn--primary" to={`/week/${week.id}`}>
                Mở tuần
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
