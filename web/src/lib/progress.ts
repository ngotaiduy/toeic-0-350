import type { ProgressState, QuizAttempt, VocabStatus, WrongAnswerRecord } from '../types';

const STORAGE_KEY = 'toeic-progress-v1';

const emptyState = (): ProgressState => ({
  attempts: [],
  wrongAnswers: [],
  checklist: {},
  part5Attempts: [],
  vocab: {},
});

function normalizeAttempt(raw: QuizAttempt): QuizAttempt {
  return {
    ...raw,
    lessonId: raw.lessonId ?? 'legacy',
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      attempts: (parsed.attempts ?? []).map(normalizeAttempt),
      wrongAnswers: parsed.wrongAnswers ?? [],
      checklist: parsed.checklist ?? {},
      part5Attempts: (parsed.part5Attempts ?? []).map(normalizeAttempt),
      vocab: parsed.vocab ?? {},
    };
  } catch {
    return emptyState();
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function sameAttempt(a: QuizAttempt, b: QuizAttempt): boolean {
  return (
    a.weekId === b.weekId &&
    a.lessonId === b.lessonId &&
    a.exerciseId === b.exerciseId
  );
}

export function recordAttempt(attempt: QuizAttempt): ProgressState {
  const state = loadProgress();
  state.attempts = [...state.attempts.filter((a) => !sameAttempt(a, attempt)), attempt];
  saveProgress(state);
  return state;
}

export function recordPart5Attempt(attempt: QuizAttempt): ProgressState {
  const state = loadProgress();
  state.part5Attempts = [...state.part5Attempts, attempt];
  saveProgress(state);
  return state;
}

export function upsertWrongAnswers(records: WrongAnswerRecord[]): ProgressState {
  const state = loadProgress();
  const map = new Map(state.wrongAnswers.map((r) => [r.questionId, r]));
  for (const r of records) {
    map.set(r.questionId, r);
  }
  state.wrongAnswers = Array.from(map.values()).sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  saveProgress(state);
  return state;
}

export function removeWrongAnswer(questionId: string): ProgressState {
  const state = loadProgress();
  state.wrongAnswers = state.wrongAnswers.filter((r) => r.questionId !== questionId);
  saveProgress(state);
  return state;
}

export function clearWrongAnswers(): ProgressState {
  const state = loadProgress();
  state.wrongAnswers = [];
  saveProgress(state);
  return state;
}

export function toggleChecklist(itemId: string): ProgressState {
  const state = loadProgress();
  state.checklist = { ...state.checklist, [itemId]: !state.checklist[itemId] };
  saveProgress(state);
  return state;
}

export function setVocabStatus(wordId: string, status: VocabStatus): ProgressState {
  const state = loadProgress();
  state.vocab = { ...state.vocab, [wordId]: status };
  saveProgress(state);
  return state;
}

export function getBestScore(
  weekId: string,
  lessonId: string,
  exerciseId: string,
): QuizAttempt | undefined {
  return loadProgress().attempts.find(
    (a) => a.weekId === weekId && a.lessonId === lessonId && a.exerciseId === exerciseId,
  );
}
