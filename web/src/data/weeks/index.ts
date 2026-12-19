import type { LessonData, WeekData } from '../../types';
import week01 from './week-01.json';
import week02 from './week-02.json';
import week03 from './week-03.json';
import week04 from './week-04.json';
import week05 from './week-05.json';
import week06 from './week-06.json';

export const WEEKS: WeekData[] = [
  week01 as WeekData,
  week02 as WeekData,
  week03 as WeekData,
  week04 as WeekData,
  week05 as WeekData,
  week06 as WeekData,
];

export function getWeek(id: string): WeekData | undefined {
  return WEEKS.find((w) => w.id === id);
}

export function getLesson(weekId: string, lessonId: string): LessonData | undefined {
  return getWeek(weekId)?.lessons.find((l) => l.id === lessonId);
}

export interface LessonEntry {
  weekId: string;
  lesson: LessonData;
}

export function getAllLessons(): LessonEntry[] {
  return WEEKS.flatMap((week) =>
    week.lessons.map((lesson) => ({ weekId: week.id, lesson })),
  );
}

export function getLessonById(lessonId: string): LessonEntry | undefined {
  return getAllLessons().find((entry) => entry.lesson.id === lessonId);
}

/** Prefer the latest ready lesson across the course; fall back to first lesson of week 1. */
export function getReadyLesson(week?: WeekData): LessonData | undefined {
  const scope = week ? [week] : WEEKS;
  for (let i = scope.length - 1; i >= 0; i--) {
    const ready = scope[i].lessons.filter((l) => l.status === 'ready');
    if (ready.length) return ready[ready.length - 1];
  }
  return scope[0]?.lessons[0];
}

export function getActiveWeek(): WeekData {
  const withReady = [...WEEKS].reverse().find((w) =>
    w.lessons.some((l) => l.status === 'ready'),
  );
  return withReady ?? WEEKS[0];
}
