import { useState } from 'react';
import { Link } from 'react-router-dom';
import { clearWrongAnswers, loadProgress, removeWrongAnswer } from '../lib/progress';

export function WrongAnswersPage() {
  const [progress, setProgress] = useState(loadProgress);

  function remove(id: string) {
    setProgress(removeWrongAnswer(id));
  }

  function clearAll() {
    setProgress(clearWrongAnswers());
  }

  return (
    <div className="page">
      <h1>Nhật ký lỗi sai</h1>
      <p className="lede">Các câu bạn làm sai được lưu để ôn lại (10 phút cuối mỗi ngày).</p>

      {progress.wrongAnswers.length === 0 ? (
        <section className="panel">
          <p>Chưa có câu sai nào. Hãy làm quiz tuần 1 hoặc Part 5.</p>
          <Link className="btn btn--primary" to="/week/week-01">
            Sang tuần 1
          </Link>
        </section>
      ) : (
        <>
          <div className="quiz__actions">
            <button type="button" className="btn btn--ghost" onClick={clearAll}>
              Xóa tất cả
            </button>
          </div>
          <ul className="wrong-list">
            {progress.wrongAnswers.map((item) => (
              <li key={item.questionId} className="wrong-list__item">
                <p className="wrong-list__prompt">{item.prompt}</p>
                <p>
                  Bạn chọn: <strong>{item.userAnswer}</strong> · Đúng:{' '}
                  <strong>{item.correctAnswer}</strong>
                </p>
                <p className="quiz-item__explain">{item.explanation}</p>
                <button type="button" className="btn btn--ghost" onClick={() => remove(item.questionId)}>
                  Đã thuộc — gỡ khỏi danh sách
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
