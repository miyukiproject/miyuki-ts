import { statusIcon } from "./helpers/statusIcon";
import { Link } from "react-router-dom";
import { useProgress } from "./contexts/ProgressContext";
import { Lesson } from "./components/types/Lesson";
import { paths } from "./routing/paths";

type ExercisesListProps = {
  lesson: Lesson;
  chapterIndex: number;
  lessonIndex: number;
};

export function ExercisesList({ lesson, chapterIndex, lessonIndex }: ExercisesListProps) {
  const { getExerciseStatus } = useProgress();

  return (
    <ul className="space-y-1 columns-3 mb-8">
      {lesson.exercises.map((exercise, index) => (
        <li key={index} className="flex items-center gap-2">
          <span
            className={`text-lg ${statusIcon(getExerciseStatus(chapterIndex, lessonIndex, index))}`}
          >
            ●
          </span>
          <Link
            to={paths.exercise(chapterIndex, lessonIndex, index)}
            className="text-mumuki-skyblue hover:underline"
          >
            {index + 1}. {exercise.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
