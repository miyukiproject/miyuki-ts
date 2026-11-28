import type { z } from "zod";
import type {
  BookMetadataSchema,
  BookOriginSchema,
  BookSchema,
  ChapterMetadataSchema,
  ChapterSchema,
  ExerciseLayoutSchema,
  ExerciseSchema,
  ExerciseTypeSchema,
  ExpectationSchema,
  LanguageSchema,
  LessonSchema,
} from "./schemas";

// tipos derivados de los schemas

export type Expectation = z.infer<typeof ExpectationSchema>;
export type ExerciseType = z.infer<typeof ExerciseTypeSchema>;
export type ExerciseLayout = z.infer<typeof ExerciseLayoutSchema>;
export type Exercise = z.infer<typeof ExerciseSchema>;
export type Language = z.infer<typeof LanguageSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type ChapterMetadata = z.infer<typeof ChapterMetadataSchema>;
export type Chapter = z.infer<typeof ChapterSchema>;
export type BookMetadata = z.infer<typeof BookMetadataSchema>;
export type Book = z.infer<typeof BookSchema>;
export type BookOrigin = z.infer<typeof BookOriginSchema>;

export type LoadedBook = {
  id: string;
  book: Book;
  origin: BookOrigin | null; // null si no vino de un provider entonces no se actualiza
};
