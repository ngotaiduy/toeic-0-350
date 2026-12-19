import { Link } from 'react-router-dom';
import { LEARN_TIPS } from '../data/tips';
import { EXTRA_DRILLS } from '../data/extra-drills';
import { VOCAB_BANK } from '../data/vocab';
import { SUPPLEMENTAL_RESOURCES } from '../data/resources';

export function LearnPage() {
  return (
    <div className="page">
      <p className="eyebrow">Kiến thức mở rộng</p>
      <h1>Học thêm</h1>
      <p className="lede">
        BTVN giữ theo lớp. Phần này bổ sung tiếng Anh nghề cho Frontend Dev làm website: từ mới,
        drills, mẹo Part 5.
      </p>

      <section className="panel panel--split">
        <div>
          <h2>Bắt đầu nhanh</h2>
          <ul className="link-list">
            <li>
              <Link to="/vocab">Flashcard {VOCAB_BANK.length} từ mới →</Link>
            </li>
            <li>
              <Link to="/practice">
                {EXTRA_DRILLS.length} bộ luyện mở rộng →
              </Link>
            </li>
            <li>
              <Link to="/part5">Part 5 bank →</Link>
            </li>
            <li>
              <Link to="/wrong">Ôn câu đã sai →</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Kết hợp với BTVN</h2>
          <p>
            Làm BTVN buổi học trước → flashcard 10 từ → 1 bộ luyện mở rộng → xem lại lỗi sai trước khi
            ngủ.
          </p>
          <Link className="btn btn--primary" to="/lessons">
            Xem các buổi học
          </Link>
        </div>
      </section>

      <section className="panel">
        <h2>Nội dung bổ sung bài học</h2>
        <p className="panel__hint">
          Tài liệu từ vựng theo chủ đề và flashcard ôn tập bổ sung cho khóa TOEIC 0–350.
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

      {LEARN_TIPS.map((section) => (
        <section className="panel" key={section.id}>
          <h2>{section.title}</h2>
          <ul className="goal-list">
            {section.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
