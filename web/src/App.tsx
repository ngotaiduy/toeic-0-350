import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LessonsPage } from './pages/LessonsPage';
import { LessonPage } from './pages/LessonPage';
import { QuizPage } from './pages/QuizPage';
import { ProgressPage } from './pages/ProgressPage';
import { WrongAnswersPage } from './pages/WrongAnswersPage';
import { Part5Page } from './pages/Part5Page';
import { MockPage } from './pages/MockPage';
import { LearnPage } from './pages/LearnPage';
import { VocabPage } from './pages/VocabPage';
import { PracticePage } from './pages/PracticePage';
import { PracticeDrillPage } from './pages/PracticeDrillPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="learn" element={<LearnPage />} />
          <Route path="vocab" element={<VocabPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="practice/:drillId" element={<PracticeDrillPage />} />
          <Route path="lessons" element={<LessonsPage />} />
          <Route path="lesson/:lessonId" element={<LessonPage />} />
          <Route path="lesson/:lessonId/quiz/:exerciseId" element={<QuizPage />} />
          <Route path="weeks" element={<Navigate to="/lessons" replace />} />
          <Route path="week/:weekId" element={<Navigate to="/lessons" replace />} />
          <Route path="week/:weekId/lesson/:lessonId" element={<LessonPage />} />
          <Route
            path="week/:weekId/lesson/:lessonId/quiz/:exerciseId"
            element={<QuizPage />}
          />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="wrong" element={<WrongAnswersPage />} />
          <Route path="part5" element={<Part5Page />} />
          <Route path="mock" element={<MockPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
