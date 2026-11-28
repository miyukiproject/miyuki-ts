import { Outlet, useParams } from "react-router-dom";
import { useActiveBook } from "../contexts/ContentContext";
import { NotFound } from "../components/NotFound";
import { parseIndex, paths } from "./paths";
import {
  ChapterContext,
  ExerciseContext,
  LessonContext,
  useChapter,
  useLesson,
} from "./scopeContext";

// Cada scope resuelve una entidad a partir de su param de ruta y la expone por
// contexto. Si no existe, renderiza <NotFound /> en lugar de las rutas hijas.
// Así, debajo de un scope, los hooks correspondientes nunca devuelven undefined.

export const ChapterScope = () => {
  const { chapterId } = useParams();
  const { book } = useActiveBook();
  const chapterIndex = parseIndex(chapterId);
  const chapter =
    chapterIndex === null ? undefined : book.chapters[chapterIndex];

  if (!chapter || chapterIndex === null) return <NotFound />;

  return (
    <ChapterContext.Provider value={{ chapter, chapterIndex }}>
      <Outlet />
    </ChapterContext.Provider>
  );
};

export const LessonScope = () => {
  const { lessonId } = useParams();
  const { chapter, chapterIndex } = useChapter();
  const lessonIndex = parseIndex(lessonId);
  const lesson =
    lessonIndex === null ? undefined : chapter.lessons[lessonIndex];

  if (!lesson || lessonIndex === null) {
    return <NotFound backTo={paths.chapter(chapterIndex)} />;
  }

  return (
    <LessonContext.Provider value={{ lesson, lessonIndex }}>
      <Outlet />
    </LessonContext.Provider>
  );
};

export const ExerciseScope = () => {
  const { exerciseId } = useParams();
  const { chapterIndex } = useChapter();
  const { lesson, lessonIndex } = useLesson();
  const exerciseIndex = parseIndex(exerciseId);
  const exercise =
    exerciseIndex === null ? undefined : lesson.exercises[exerciseIndex];

  if (!exercise || exerciseIndex === null) {
    return <NotFound backTo={paths.lesson(chapterIndex, lessonIndex)} />;
  }

  return (
    <ExerciseContext.Provider
      key={paths.exercise(chapterIndex, lessonIndex, exerciseIndex)} // necesario para hacer remount al cambiar el ejercicio
      value={{ exercise, exerciseIndex }}
    >
      <Outlet />
    </ExerciseContext.Provider>
  );
};
