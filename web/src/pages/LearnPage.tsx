import { Link } from 'react-router-dom';
import { LEARN_TIPS } from '../data/tips';
import { EXTRA_DRILLS } from '../data/extra-drills';
import { VOCAB_BANK } from '../data/vocab';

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
          <Link className="btn btn--primary" to="/week/week-01">
            Về tuần học
          </Link>
        </div>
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
