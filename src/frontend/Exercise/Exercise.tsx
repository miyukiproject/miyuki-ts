import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { Heading1 } from "../components/Title";
import CodePlayground from "../CodePlayground/CodePlayground";
import { PlaygroundProvider } from "../CodePlayground/PlaygroundContext";
import PlaygroundHeader from "../CodePlayground/Header/PlaygroundHeader";
import FeedbackArea from "./FeedbackArea";
import Assignment from "./Assignment";
import { layout } from "./utils";
import { PageLayout } from "../components/PageLayout";
import { ProgressBar } from "../ProgressBar";
import { ProgressScope } from "../helpers/progressStorage";
import { useProgress } from "../contexts/ProgressContext";
import { useNextResource } from "../hooks/useNextResource";
import { useContent } from "../contexts/ContentContext";

const Exercise: React.FC = () => {
  const { t } = useTranslation();
  const { chapterId, lessonId, exerciseId } = useParams();

  const { isLoading, saveExercise, getExerciseProgress } = useProgress();
  const { activeBookId, getLesson, getExercise } = useContent();
  const nextResource = useNextResource();

  const exerciseIndex = Number(exerciseId);
  const exercise = getExercise(exerciseId, chapterId, lessonId);
  const lesson = getLesson(lessonId, chapterId);

  const progressScope: ProgressScope = useMemo(
    () => ({
      bookId: activeBookId,
      chapterId: Number(chapterId),
      lessonId: Number(lessonId),
      exerciseId: exerciseIndex,
    }),
    [activeBookId, chapterId, exerciseIndex, lessonId],
  );

  const [showHint, setShowHint] = useState<boolean>(false);

  useEffect(() => {
    if (isLoading || !exercise || exercise.type !== "reading") {
      return;
    }

    const cId = Number(chapterId);
    const lId = Number(lessonId);

    const isAlreadySaved =
      getExerciseProgress(cId, lId, exerciseIndex)?.state === "passed";

    if (isAlreadySaved) {
      return;
    }

    void saveExercise(progressScope, "", "passed");
  }, [
    isLoading,
    exercise,
    chapterId,
    lessonId,
    exerciseIndex,
    getExerciseProgress,
    saveExercise,
    progressScope,
  ]);

  if (!exercise) {
    return (
      <PageLayout>
        <div className="bg-white border rounded-lg p-8 my-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {t("exerciseNotFound", { defaultValue: "Ejercicio no encontrado" })}
          </h2>
          <p className="text-gray-600 mb-6">
            {t("exerciseNotFoundDescription", {
              defaultValue:
                "El ejercicio solicitado no existe o no se pudo cargar.",
            })}
          </p>
          <Link
            to={
              chapterId && lessonId
                ? `/chapters/${chapterId}/lessons/${lessonId}`
                : "/"
            }
            className="inline-block bg-mumuki-rose hover:bg-mumuki-rose-darken text-white px-5 py-2.5 rounded font-medium"
          >
            {t("backToLesson", { defaultValue: "Volver a la lección" })}
          </Link>
        </div>
      </PageLayout>
    );
  }

  const exerciseLayout = exercise.layout as keyof typeof layout.container;

  return (
    <PageLayout>
      <Heading1>
        {t("exerciseTitle", {
          number: Number(exerciseId) + 1,
          name: exercise.name,
        })}
      </Heading1>

      <PlaygroundProvider exercise={exercise} progressScope={progressScope}>
        <ProgressBar currentIndex={exerciseIndex} exercises={lesson?.exercises ?? []} />
        <div className={`${layout.container[exerciseLayout]} gap-6`}>
          <Assignment
            exercise={exercise}
            setShowHint={setShowHint}
            showHint={showHint}
          />

          <div
            className={`flex flex-col gap-4 rounded ${layout.text[exerciseLayout]}`}
          >
            <div className="flex flex-col">
              <PlaygroundHeader />
              <CodePlayground />
            </div>
          </div>
        </div>
        <FeedbackArea nextResource={nextResource} />
      </PlaygroundProvider>
    </PageLayout>
  );
};

export default Exercise;
