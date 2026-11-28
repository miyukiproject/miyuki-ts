import { Link, useParams } from "react-router-dom";
import { useContent } from "./contexts/ContentContext";

export function Breadcrumbs() {
  const { chapterId, lessonId, exerciseId } = useParams();
  const { getBook, getChapter, getLesson, getExercise } = useContent();
  const book = getBook()
  if (!book) return;
  const chapter = getChapter(chapterId);
  const lesson = getLesson(lessonId, chapterId);
  const exercise = getExercise(exerciseId, chapterId, lessonId);

  return (
    <nav className="text-gray-600 mb-4 flex items-center gap-2">
      <span className="font-semibold text-blue-600"></span>
      <Link to="/" className="hover:underline">
        {book.name}
      </Link>

      {chapter && (
        <>
          <span>/</span>
          <Link to={`/chapters/${chapterId}`} className="hover:underline">
            {Number(chapterId) + 1}. {chapter.name}
          </Link>
        </>
      )}

      {lesson && (
        <>
          <span>/</span>
          <Link
            to={`/chapters/${chapterId}/lessons/${lessonId}`}
            className="hover:underline"
          >
            {Number(lessonId) + 1}. {lesson.name}
          </Link>
        </>
      )}

      {exercise && (
        <>
          <span>/</span>
          <Link
            to={`/chapters/${chapterId}/lessons/${lessonId}/exercises/${exerciseId}`}
            className="hover:underline"
          >
            {Number(exerciseId) + 1}. {exercise.name}
          </Link>
        </>
      )}
    </nav>
  );
}
