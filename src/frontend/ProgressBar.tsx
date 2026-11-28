import { Link } from "react-router-dom";
import { ProgressStatus } from "./ProgressStatus";
import { usePlayground } from "./hooks/usePlayground";
import { useProgress } from "./contexts/ProgressContext";
import { useChapter, useExercise, useLesson } from "./routing/scopeContext";
import { paths } from "./routing/paths";

const styles: Record<ProgressStatus, string> = {
  passed: "bg-progress-passed",
  warning: "bg-progress-warning",
  pending: "bg-progress-pending",
  failed: "bg-progress-failed",
  error: "bg-progress-error",
  processing: "bg-progress-processing animate-pulse",
};

export const ProgressBar = () => {
  const { chapterIndex } = useChapter();
  const { lesson, lessonIndex } = useLesson();
  const { exerciseIndex } = useExercise();
  const { getExerciseStatus } = useProgress();
  const { status: currentStatus } = usePlayground();

  return (
    <div className="flex gap-0.5 mb-6">
      {lesson.exercises.map((_, index) => {
        const isCurrent = index === exerciseIndex;
        const status =
          (isCurrent ? currentStatus : null) ??
          getExerciseStatus(chapterIndex, lessonIndex, index);

        return (
          <Link
            key={index}
            to={paths.exercise(chapterIndex, lessonIndex, index)}
            className={`progress-bar-step ${styles[status]} ${isCurrent ? "active" : ""}`}
          />
        );
      })}
    </div>
  );
};
