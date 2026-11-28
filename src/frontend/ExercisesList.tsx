import { statusIcon } from "./helpers/statusIcon";
import { Link, useParams } from "react-router-dom";
import { useProgress } from "./contexts/ProgressContext";
import { Lesson } from "./components/types/Lesson";

type ExercisesListProps = {
  lesson: Lesson
};

export function ExercisesList({ lesson }: ExercisesListProps) {
  const { getExerciseStatus } = useProgress()
  const { chapterId, lessonId } = useParams();

  return (
    <ul className="space-y-1 columns-3 mb-8">
      {lesson.exercises.map((exercise, index) => (
        <li key={index} className="flex items-center gap-2">
          <span className={`text-lg ${statusIcon(getExerciseStatus(Number(chapterId), Number(lessonId), index))}`}>●</span>
          <Link
            to={`/chapters/${chapterId}/lessons/${lessonId}/exercises/${index}`}
            className="text-mumuki-skyblue hover:underline"
          >
            {index + 1}. {exercise.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
