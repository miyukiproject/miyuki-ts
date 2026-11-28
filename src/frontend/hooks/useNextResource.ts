import { useTranslation } from "react-i18next";
import { useContent } from "../contexts/ContentContext";
import { useParams } from "react-router-dom";

export const useNextResource = () => {
  const { t } = useTranslation();
  const { chapterId, lessonId, exerciseId } = useParams()
  const { getChapter, getLesson, getExercise } = useContent()

  const nextExercise = getExercise(
    Number(exerciseId) + 1,
    chapterId,
    lessonId,
  );

  if (nextExercise) {
    return {
      name: nextExercise.name,
      to: `/chapters/${chapterId}/lessons/${lessonId}/exercises/${Number(exerciseId) + 1}`,
      kind: t("exercise"),
    };
  }

  const nextLesson = getLesson(Number(lessonId) + 1, chapterId);
  if (nextLesson) {
    return {
      name: nextLesson.name,
      to: `/chapters/${chapterId}/lessons/${Number(lessonId) + 1}/exercises/0`,
      kind: t("lesson"),
    };
  }

  const nextChapter = getChapter(Number(chapterId) + 1);
  if (nextChapter) {
    return {
      name: nextChapter.name,
      to: `/chapters/${Number(chapterId) + 1}`,
      kind: t("chapter"),
    };
  }

  return {
    name: t("home"),
    to: "/",
    kind: t("home"),
  };
};
