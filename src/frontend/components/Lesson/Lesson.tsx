import React from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";
import { Description } from "../Description";
import { ExercisesList } from "../../ExercisesList";
import { PageLayout } from "../PageLayout";
import { LessonHeader } from "./LessonHeader";
import { Heading2 } from "../Title";
import { useContent } from "../../contexts/ContentContext";

export const Lesson: React.FC = () => {
  const { t } = useTranslation();
  const { chapterId, lessonId } = useParams();

  const { getLesson } = useContent();
  const lesson = getLesson(lessonId, chapterId);

  return (
    <PageLayout>
      <LessonHeader />

      <Description className="prose max-w-none mb-10">
        {lesson.description}
      </Description>

      <Heading2>{t("exercises")}</Heading2>
      <ExercisesList lesson={lesson} />

      <StartLessonButton />
    </PageLayout>
  );
};

const StartLessonButton = () => {
  const { chapterId, lessonId } = useParams();
  const { t } = useTranslation();

  return (
    <Link
      to={`/chapters/${chapterId}/lessons/${lessonId}/exercises/0`}
      className="inline-block bg-mumuki-rose hover:bg-mumuki-rose-darken text-white px-6 py-3 rounded font-semibold"
    >
      {t("continueLesson")}
    </Link>
  );
};
