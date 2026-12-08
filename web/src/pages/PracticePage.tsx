import { Link } from 'react-router-dom';
import { EXTRA_DRILLS } from '../data/extra-drills';
import { getBestScore } from '../lib/progress';

export function PracticePage() {
  return (
    <div className="page">
      <p className="eyebrow">Ngoài BTVN</p>
      <h1>Luyện tập mở rộng</h1>
      <p className="lede">
        Bài tập bổ sung để củng cố grammar và từ vựng — không thay BTVN, mà giúp bạn làm bài chắc hơn.
      </p>

      <ul className="exercise-list">
        {EXTRA_DRILLS.map((drill) => {
          const best = getBestScore('extra', drill.id, 'main');
          return (
            <li key={drill.id} className="exercise-list__item">
              <div>
                <h3>{drill.title}</h3>
                <p>{drill.description}</p>
                <p className="meta">
                  {drill.questions.length} câu · {drill.level}
                  {best
                    ? ` · Điểm tốt nhất: ${best.score}/${best.total}`
                    : ' · Chưa làm'}
                </p>
              </div>
              <Link className="btn btn--primary" to={`/practice/${drill.id}`}>
                Luyện ngay
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="panel">
        <h2>Gợi ý thứ tự</h2>
        <ol>
          <li>Countable / Uncountable mở rộng</li>
          <li>Word family</li>
          <li>Số nhiều mở rộng</li>
          <li>Web / Frontend vocabulary</li>
          <li>
            Rồi sang <Link to="/part5">Part 5</Link> / <Link to="/mock">Mini mock</Link>
          </li>
        </ol>
      </section>
    </div>
  );
}
