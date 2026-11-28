import { useTranslation } from "react-i18next";
import { useActiveBook } from "../contexts/ContentContext";
import { useChapter, useExercise, useLesson } from "../routing/scopeContext";
import { paths } from "../routing/paths";

export type NextResource = {
  name: string;
  to: string;
  kind: string;
};

export const useNextResource = (): NextResource => {
  const { t } = useTranslation();
  const { book } = useActiveBook();
  const { chapter, chapterIndex } = useChapter();
  const { lesson, lessonIndex } = useLesson();
  const { exerciseIndex } = useExercise();

  const nextExercise = lesson.exercises[exerciseIndex + 1];
  if (nextExercise) {
    return {
      name: nextExercise.name,
      to: paths.exercise(chapterIndex, lessonIndex, exerciseIndex + 1),
      kind: t("exercise"),
    };
  }

  const nextLesson = chapter.lessons[lessonIndex + 1];
  if (nextLesson) {
    return {
      name: nextLesson.name,
      to: paths.exercise(chapterIndex, lessonIndex + 1, 0),
      kind: t("lesson"),
    };
  }

  const nextChapter = book.chapters[chapterIndex + 1];
  if (nextChapter) {
    return {
      name: nextChapter.name,
      to: paths.chapter(chapterIndex + 1),
      kind: t("chapter"),
    };
  }

  return {
    name: t("home"),
    to: paths.book(),
    kind: t("home"),
  };
};
