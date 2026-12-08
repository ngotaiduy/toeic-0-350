import { QuizPlayer } from '../components/QuizPlayer';
import { PART5_BANK } from '../data/part5';

export function Part5Page() {
  return (
    <div className="page">
      <p className="eyebrow">Giai đoạn B</p>
      <h1>Part 5 — Noun & word form</h1>
      <p className="lede">
        15 câu mở rộng (nouns + marketing). Luyện trước khi làm mini mock có timer.
      </p>
      <QuizPlayer
        weekId="part5"
        lessonId="bank"
        exerciseId="part5-bank"
        title="Part 5 practice (15 câu)"
        questions={PART5_BANK}
        mode="part5"
      />
    </div>
  );
}
