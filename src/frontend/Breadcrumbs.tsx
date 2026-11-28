import { Link } from "react-router-dom";
import { useActiveBook } from "./contexts/ContentContext";
import {
  useOptionalChapter,
  useOptionalExercise,
  useOptionalLesson,
} from "./routing/scopeContext";
import { paths } from "./routing/paths";

const label = (index: number, name: string) => `${index + 1}. ${name}`;

export function Breadcrumbs() {
  const { book } = useActiveBook();
  const chapterScope = useOptionalChapter();
  const lessonScope = useOptionalLesson();
  const exerciseScope = useOptionalExercise();

  return (
    <nav className="text-gray-600 mb-4 flex items-center gap-2">
      <span className="font-semibold text-blue-600"></span>
      <Link to={paths.book()} className="hover:underline">
        {book.name}
      </Link>

      {chapterScope && (
        <Crumb
          path={paths.chapter(chapterScope.chapterIndex)}
          label={label(
            chapterScope.chapterIndex,
            chapterScope.chapter.name,
          )}
        />
      )}

      {chapterScope && lessonScope && (
        <Crumb
          path={paths.lesson(
            chapterScope.chapterIndex,
            lessonScope.lessonIndex,
          )}
          label={label(lessonScope.lessonIndex, lessonScope.lesson.name)}
        />
      )}

      {chapterScope && lessonScope && exerciseScope && (
        <Crumb
          path={paths.exercise(
            chapterScope.chapterIndex,
            lessonScope.lessonIndex,
            exerciseScope.exerciseIndex,
          )}
          label={label(
            exerciseScope.exerciseIndex,
            exerciseScope.exercise.name,
          )}
        />
      )}
    </nav>
  );
}

type CrumbProps = {
  path: string;
  label: string;
};

function Crumb({ path, label }: CrumbProps) {
  return (
    <div className="">
      <span>/</span>
      <Link to={path} className="hover:underline">
        {label}
      </Link>
    </div>
  );
}
