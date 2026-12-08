import type { LessonData, WeekData } from '../../types';
import week01 from './week-01.json';

export const WEEKS: WeekData[] = [week01 as WeekData];

export function getWeek(id: string): WeekData | undefined {
  return WEEKS.find((w) => w.id === id);
}

export function getLesson(weekId: string, lessonId: string): LessonData | undefined {
  return getWeek(weekId)?.lessons.find((l) => l.id === lessonId);
}

export function getReadyLesson(week: WeekData): LessonData | undefined {
  return week.lessons.find((l) => l.status === 'ready') ?? week.lessons[0];
}
