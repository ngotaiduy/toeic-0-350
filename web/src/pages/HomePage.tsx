import { Link } from 'react-router-dom';
import { WEEKS, getActiveWeek, getReadyLesson } from '../data/weeks';
import { WEEKLY_ROUTINE, WEEK1_CHECKLIST } from '../data/routine';
import { loadProgress, toggleChecklist } from '../lib/progress';
import { useState } from 'react';

export function HomePage() {
  const [progress, setProgress] = useState(loadProgress);
  const week = getActiveWeek();
  const readyLesson = getReadyLesson(week);

  function onToggle(id: string) {
    setProgress(toggleChecklist(id));
  }

  const todayIndex = (new Date().getDay() + 6) % 7; // Mon=0
  const today = WEEKLY_ROUTINE[todayIndex];

  return (
    <div className="page home">
      <section className="hero-panel">
        <p className="eyebrow">Lộ trình K3</p>
        <h1>TOEIC từ 0 đến 350</h1>
        <p className="lede">
          BTVN khóa K3 trên lớp + học thêm theo nghề Frontend/làm website: từ vựng IT, luyện Part 5,
          2 buổi/tuần · 2 giờ/ngày.
        </p>
        <div className="hero-panel__actions">
          <Link className="btn btn--primary" to="/learn">
            Học thêm
          </Link>
          <Link className="btn btn--ghost" to="/vocab">
            Từ vựng
          </Link>
          {readyLesson && (
            <Link
              className="btn btn--ghost"
              to={`/week/${week.id}/lesson/${readyLesson.id}`}
            >
              BTVN {readyLesson.title}
            </Link>
          )}
        </div>
      </section>

      <section className="panel">
        <h2>Lịch hôm nay · {today.day}</h2>
        <p className="panel__hint">
          Tổng ~{today.items.reduce((s, i) => s + i.minutes, 0)} phút · nhịp 2 buổi/tuần
        </p>
        <ul className="routine-list">
          {today.items.map((item) => (
            <li key={item.id}>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={!!progress.checklist[item.id]}
                  onChange={() => onToggle(item.id)}
                />
                <span>
                  {item.label} <em>{item.minutes}′</em>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Checklist tuần 1</h2>
        <ul className="routine-list">
          {WEEK1_CHECKLIST.map((item) => (
            <li key={item.id}>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={!!progress.checklist[item.id]}
                  onChange={() => onToggle(item.id)}
                />
                <span>{item.label}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel panel--split">
        <div>
          <h2>Lộ trình 12 buổi</h2>
          <p>
            Đang học <strong>{week.title}</strong> — {week.summary}
          </p>
          <ul className="goal-list">
            {WEEKS.map((w) => {
              const ready = w.lessons.filter((l) => l.status === 'ready').length;
              return (
                <li key={w.id}>
                  <Link to={`/week/${w.id}`}>
                    {w.title}: {ready}/{w.lessons.length} buổi đã mở
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link to="/weeks">Xem tất cả tuần →</Link>
        </div>
        <div>
          <h2>Mở rộng</h2>
          <ul className="link-list">
            <li>
              <Link to="/vocab">Flashcard từ mới</Link>
            </li>
            <li>
              <Link to="/practice">Luyện ngoài BTVN</Link>
            </li>
            <li>
              <Link to="/part5">Bank Part 5</Link>
            </li>
            <li>
              <Link to="/mock">Mini mock có timer</Link>
            </li>
            <li>
              <Link to="/wrong">Nhật ký lỗi sai</Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
