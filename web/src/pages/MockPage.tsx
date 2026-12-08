import { QuizPlayer } from '../components/QuizPlayer';
import { MINI_MOCK_DURATION_SEC, PART5_BANK } from '../data/part5';

export function MockPage() {
  return (
    <div className="page">
      <p className="eyebrow">Mini mock</p>
      <h1>Kiểm tra nhanh Part 5</h1>
      <p className="lede">
        {PART5_BANK.length} câu · giới hạn {MINI_MOCK_DURATION_SEC / 60} phút. Khi đạt ổn định ≥ 70% ở
        2 lần liên tiếp, báo mình để đánh giá bước đăng ký thi.
      </p>
      <QuizPlayer
        weekId="mock"
        lessonId="mini"
        exerciseId="mini-mock-part5"
        title="Mini mock Part 5"
        questions={PART5_BANK}
        mode="mock"
        timedSeconds={MINI_MOCK_DURATION_SEC}
      />
    </div>
  );
}
