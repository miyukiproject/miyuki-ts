import { Link } from "react-router-dom";
import { ExercisesList } from "../../ExercisesList";
import { Heading3 } from "../Title";
import { Lesson } from "../types/Lesson";
import { paths } from "../../routing/paths";

type LessonCardProps = {
  lesson: Lesson;
  lessonIndex: number;
  chapterIndex: number;
};

export const LessonCard = ({
  lesson,
  lessonIndex,
  chapterIndex,
}: LessonCardProps) => (
  <div className="mb-8">
    <Heading3>
      {lessonIndex + 1}.{" "}
      <Link
        to={paths.lesson(chapterIndex, lessonIndex)}
        className="hover:underline"
      >
        {lesson.name}
      </Link>
    </Heading3>

    <ExercisesList
      lesson={lesson}
      chapterIndex={chapterIndex}
      lessonIndex={lessonIndex}
    />
  </div>
);
