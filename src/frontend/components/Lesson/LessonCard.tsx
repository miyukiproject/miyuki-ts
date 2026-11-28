import { Link } from "react-router-dom";
import { ExercisesList } from "../../ExercisesList";
import { Heading3 } from "../Title";
import { Lesson } from "../types/Lesson";

type LessonCard = {
  lesson: Lesson;
  id: number;
  chapterId: number;
};

export const LessonCard = ({ lesson, id, chapterId }: LessonCard) => {
  return (
    <div key={id} className="mb-8">
      <Heading3>
        {id + 1}.{" "}
        <Link
          to={`/chapters/${chapterId}/lessons/${id}`}
          className="hover:underline"
        >
          {lesson.name}
        </Link>
      </Heading3>

      <ExercisesList lesson={lesson} />
    </div>
  );
};
