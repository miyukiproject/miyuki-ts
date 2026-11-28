import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { useActiveBook } from "../contexts/ContentContext";
import { useChapter, useExercise, useLesson } from "../routing/scopeContext";

const Exercise: React.FC = () => {
  const { t } = useTranslation();

  const { id: bookId } = useActiveBook();
  const { chapterIndex } = useChapter();
  const { lessonIndex } = useLesson();
  const { exercise, exerciseIndex } = useExercise();
  const { isLoading, saveExercise, getExerciseProgress } = useProgress();
  const nextResource = useNextResource();

  const progressScope: ProgressScope = useMemo(
    () => ({
      bookId,
      chapterId: chapterIndex,
      lessonId: lessonIndex,
      exerciseId: exerciseIndex,
    }),
    [bookId, chapterIndex, lessonIndex, exerciseIndex],
  );

  const [showHint, setShowHint] = useState<boolean>(false);

  // Los ejercicios de lectura se marcan como resueltos al visitarlos.
  useEffect(() => {
    if (isLoading || exercise.type !== "reading") return;

    const alreadyPassed =
      getExerciseProgress(chapterIndex, lessonIndex, exerciseIndex)?.state ===
      "passed";
    if (alreadyPassed) return;

    void saveExercise(progressScope, "", "passed");
  }, [
    isLoading,
    exercise.type,
    chapterIndex,
    lessonIndex,
    exerciseIndex,
    getExerciseProgress,
    saveExercise,
    progressScope,
  ]);

  const exerciseLayout = exercise.layout as keyof typeof layout.container;

  return (
    <PageLayout>
      <Heading1>
        {t("exerciseTitle", {
          number: exerciseIndex + 1,
          name: exercise.name,
        })}
      </Heading1>

      <PlaygroundProvider exercise={exercise} progressScope={progressScope}>
        <ProgressBar />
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
