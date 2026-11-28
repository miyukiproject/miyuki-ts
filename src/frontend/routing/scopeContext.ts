import { createContext, useContext } from "react";
import type { Chapter } from "../components/types/Guide";
import type { Lesson } from "../components/types/Lesson";
import type { Exercise } from "../components/types/Exercise";

// Contextos y hooks de los route scopes (ver ./scopes.tsx).

export type ChapterScopeValue = { chapter: Chapter; chapterIndex: number };
export type LessonScopeValue = { lesson: Lesson; lessonIndex: number };
export type ExerciseScopeValue = { exercise: Exercise; exerciseIndex: number };

export const ChapterContext = createContext<ChapterScopeValue | null>(null);
export const LessonContext = createContext<LessonScopeValue | null>(null);
export const ExerciseContext = createContext<ExerciseScopeValue | null>(null);

const required = <T>(value: T | null, hook: string, scope: string): T => {
  if (value === null) throw new Error(`${hook} must be used within ${scope}`);
  return value;
};

export const useChapter = () =>
  required(useContext(ChapterContext), "useChapter", "ChapterScope");
export const useLesson = () =>
  required(useContext(LessonContext), "useLesson", "LessonScope");
export const useExercise = () =>
  required(useContext(ExerciseContext), "useExercise", "ExerciseScope");

// Variantes opcionales para componentes que se renderizan en cualquier nivel
// (breadcrumbs, footer).
export const useOptionalChapter = () => useContext(ChapterContext);
export const useOptionalLesson = () => useContext(LessonContext);
export const useOptionalExercise = () => useContext(ExerciseContext);
