import { Link, useParams } from 'react-router-dom';
import { getLessonById } from '../data/weeks';
import { QuizPlayer } from '../components/QuizPlayer';

export function QuizPage() {
  const { lessonId = '', exerciseId = '' } = useParams();
  const entry = getLessonById(lessonId);
  const exercise = entry?.lesson.exercises.find((e) => e.id === exerciseId);

  if (!entry || !exercise) {
    return (
      <div className="page">
        <h1>Không tìm thấy bài tập</h1>
        <Link to="/lessons">← Quay lại danh sách buổi học</Link>
      </div>
    );
  }

  const { weekId, lesson } = entry;

  return (
    <div className="page">
      <p className="eyebrow">
        <Link to={`/lesson/${lesson.id}`}>
          ← {lesson.title} · BTVN
        </Link>
      </p>
      <QuizPlayer
        key={`${lesson.id}-${exercise.id}`}
        weekId={weekId}
        lessonId={lesson.id}
        exerciseId={exercise.id}
        title={exercise.title}
        questions={exercise.questions}
      />
    </div>
  );
}
