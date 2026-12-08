import { Link, useParams } from 'react-router-dom';
import { getLesson, getWeek } from '../data/weeks';
import { QuizPlayer } from '../components/QuizPlayer';

export function QuizPage() {
  const { weekId = '', lessonId = '', exerciseId = '' } = useParams();
  const week = getWeek(weekId);
  const lesson = getLesson(weekId, lessonId);
  const exercise = lesson?.exercises.find((e) => e.id === exerciseId);

  if (!week || !lesson || !exercise) {
    return (
      <div className="page">
        <h1>Không tìm thấy bài tập</h1>
        <Link to="/">Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <p className="eyebrow">
        <Link to={`/week/${week.id}/lesson/${lesson.id}`}>
          ← {lesson.title} · BTVN
        </Link>
      </p>
      <QuizPlayer
        weekId={week.id}
        lessonId={lesson.id}
        exerciseId={exercise.id}
        title={exercise.title}
        questions={exercise.questions}
      />
    </div>
  );
}
