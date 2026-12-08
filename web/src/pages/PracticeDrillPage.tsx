import { Link, useParams } from 'react-router-dom';
import { EXTRA_DRILLS } from '../data/extra-drills';
import { QuizPlayer } from '../components/QuizPlayer';

export function PracticeDrillPage() {
  const { drillId = '' } = useParams();
  const drill = EXTRA_DRILLS.find((d) => d.id === drillId);

  if (!drill) {
    return (
      <div className="page">
        <h1>Không tìm thấy bài luyện</h1>
        <Link to="/practice">← Luyện tập mở rộng</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="eyebrow">
        <Link to="/practice">← Luyện tập mở rộng</Link>
      </p>
      <QuizPlayer
        weekId="extra"
        lessonId={drill.id}
        exerciseId="main"
        title={drill.title}
        questions={drill.questions}
      />
    </div>
  );
}
