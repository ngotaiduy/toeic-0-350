export type QuestionType = 'cu' | 'wordForm' | 'plural' | 'mcq' | 'fillBlank';
export type LessonStatus = 'ready' | 'upcoming';

export interface TheoryBlock {
  title: string;
  points: string[];
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
}

export interface CuQuestion extends BaseQuestion {
  type: 'cu';
  noun: string;
  answer: 'C' | 'U';
}

export interface WordFormQuestion extends BaseQuestion {
  type: 'wordForm';
  sentence: string;
  options: [string, string];
  answer: string;
}

export interface PluralQuestion extends BaseQuestion {
  type: 'plural';
  singular: string;
  answer: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  sentence: string;
  options: string[];
  answer: string;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fillBlank';
  sentence: string;
  /** Base word shown as hint, e.g. RELY */
  hint?: string;
  answer: string;
  /** Optional accepted variants (normalized lowercase) */
  accept?: string[];
}

export type Question =
  | CuQuestion
  | WordFormQuestion
  | PluralQuestion
  | McqQuestion
  | FillBlankQuestion;

export interface Exercise {
  id: string;
  title: string;
  instruction: string;
  questions: Question[];
}

export interface LessonData {
  id: string;
  number: number;
  title: string;
  topic: string;
  status: LessonStatus;
  goals: string[];
  theory: TheoryBlock[];
  exercises: Exercise[];
  /** Class slide / PDF on Drive */
  slideUrl?: string;
  /** Official homework (Google Form / Doc) — submit for class */
  homeworkUrl?: string;
  homeworkNote?: string;
}

export interface WeekData {
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: LessonData[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  minutes: number;
}

export interface DayRoutine {
  day: string;
  items: ChecklistItem[];
}

export interface WrongAnswerRecord {
  questionId: string;
  weekId: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  savedAt: string;
}

export interface QuizAttempt {
  weekId: string;
  lessonId: string;
  exerciseId: string;
  score: number;
  total: number;
  completedAt: string;
}

export type VocabStatus = 'new' | 'learning' | 'known';

export interface ProgressState {
  attempts: QuizAttempt[];
  wrongAnswers: WrongAnswerRecord[];
  checklist: Record<string, boolean>;
  part5Attempts: QuizAttempt[];
  vocab: Record<string, VocabStatus>;
}
