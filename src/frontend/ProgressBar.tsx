import { Link, useParams } from "react-router-dom";
import { ProgressStatus } from "./ProgressStatus";
import { usePlayground } from "./hooks/usePlayground";
import { Exercise } from "./components/types/Exercise";
import { useProgress } from "./contexts/ProgressContext";

type ProgressBarProps = {
  exercises: Exercise[];
  currentIndex: number;
};

const styles: Record<ProgressStatus, string> = {
  passed: "bg-progress-passed",
  warning: "bg-progress-warning",
  pending: "bg-progress-pending",
  failed: "bg-progress-failed",
  error: "bg-progress-error",
  processing: "bg-progress-processing animate-pulse",
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  exercises,
  currentIndex,
}) => {
  const { chapterId, lessonId } = useParams();
  const { getExerciseStatus } = useProgress();
  const { status: currentStatus } = usePlayground();

  return exercises.map((_, index) => {
    const status =
      (index === currentIndex ? currentStatus : null) ??
      getExerciseStatus(Number(chapterId), Number(lessonId), index);

    return (
      <Link
        key={index}
        to={`/chapters/${chapterId}/lessons/${lessonId}/exercises/${index}`}
        className={`progress-bar-step ${styles[status]} ${
          index === currentIndex ? "active" : ""
        }`}
      />
    );
  });
};
