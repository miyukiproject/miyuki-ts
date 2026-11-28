import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Description } from "../Description";
import { ExercisesList } from "../../ExercisesList";
import { PageLayout } from "../PageLayout";
import { LessonHeader } from "./LessonHeader";
import { Heading2 } from "../Title";
import { useChapter, useLesson } from "../../routing/scopeContext";
import { paths } from "../../routing/paths";

export const Lesson: React.FC = () => {
  const { t } = useTranslation();
  const { chapterIndex } = useChapter();
  const { lesson, lessonIndex } = useLesson();

  return (
    <PageLayout>
      <LessonHeader />

      <Description className="prose max-w-none mb-10">
        {lesson.description}
      </Description>

      <Heading2>{t("exercises")}</Heading2>
      <ExercisesList
        lesson={lesson}
        chapterIndex={chapterIndex}
        lessonIndex={lessonIndex}
      />

      <Link
        to={paths.exercise(chapterIndex, lessonIndex, 0)}
        className="inline-block bg-mumuki-rose hover:bg-mumuki-rose-darken text-white px-6 py-3 rounded font-semibold"
      >
        {t("continueLesson")}
      </Link>
    </PageLayout>
  );
};
