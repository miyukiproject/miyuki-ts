import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
  useRef,
} from "react";
import {
  ProgressScope,
  StoredBookProgress,
  StoredExerciseProgress,
  loadBookProgress,
  saveExerciseProgress,
  onProgressInfoUpdated,
} from "../helpers/progressStorage";
import { ProgressState } from "../model/progress";
import { ProgressStatus } from "../ProgressStatus";

export interface ProgressContextType {
  bookProgress: StoredBookProgress | null;
  saveExercise: (
    scope: ProgressScope,
    solution: string,
    state: ProgressState,
  ) => Promise<void>;
  getExerciseProgress: (
    chapterId: number,
    lessonId: number,
    exerciseId: number,
  ) => StoredExerciseProgress | undefined;
  getExerciseStatus: (
    chapterId: number,
    lessonId: number,
    exerciseId: number,
  ) => ProgressStatus;
  isLoading: boolean;
  /** true una vez que se cargó el progreso del libro actual al menos una vez */
  isReady: boolean;
}

type SavedChapter = StoredBookProgress["chapters"][number];
type SavedLesson = SavedChapter["lessons"][number];
type SavedExercise = SavedLesson["exercises"][number];

const progressStatusByState: Record<string, ProgressStatus> = {
  passed: "passed",
  passed_with_warnings: "warning",
  error: "error",
};

const ProgressContext = createContext<ProgressContextType | undefined>(
  undefined,
);

const upsertBookProgress = (
  current: StoredBookProgress | null,
  scope: ProgressScope,
  solution: string,
  state: ProgressState,
) => {
  const nextProgress: StoredBookProgress = current ?? {
    book_id: scope.bookId,
    chapters: [],
  };
  const nextChapter: SavedChapter = nextProgress.chapters.find(
    (chapter) => chapter.chapter_id === scope.chapterId,
  ) ?? {
    chapter_id: scope.chapterId,
    lessons: [],
  };
  const nextLesson: SavedLesson = nextChapter.lessons.find(
    (savedLesson) => savedLesson.lesson_id === scope.lessonId,
  ) ?? {
    lesson_id: scope.lessonId,
    exercises: [],
  };

  const nextExercise: SavedExercise = {
    exercise_id: scope.exerciseId,
    solution,
    state,
  };

  const exerciseIndex = nextLesson.exercises.findIndex(
    (saved) => saved.exercise_id === scope.exerciseId,
  );

  if (exerciseIndex >= 0) {
    nextLesson.exercises[exerciseIndex] = nextExercise;
  } else {
    nextLesson.exercises.push(nextExercise);
  }

  if (!nextChapter.lessons.includes(nextLesson)) {
    nextChapter.lessons.push(nextLesson);
  }

  if (!nextProgress.chapters.includes(nextChapter)) {
    nextProgress.chapters.push(nextChapter);
  }

  return { ...nextProgress };
};

export const ProgressProvider: React.FC<{
  bookId: string;
  children: ReactNode;
}> = ({ bookId, children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadedBookId, setLoadedBookId] = useState<string | null>(null);
  const [bookProgress, setBookProgress] = useState<StoredBookProgress | null>(
    null,
  );
  const loadRequestId = useRef(0);

  useEffect(() => {
    let active = true;

    const reloadProgress = () => {
      setIsLoading(true);
      const requestId = ++loadRequestId.current;
      void loadBookProgress(bookId)
        .then((savedProgress) => {
          if (active && requestId === loadRequestId.current) {
            setBookProgress(savedProgress);
            setLoadedBookId(bookId);
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (active && requestId === loadRequestId.current) {
            setBookProgress(null);
            setLoadedBookId(bookId);
            setIsLoading(false);
          }
        });
    };

    reloadProgress();
    const dispose = onProgressInfoUpdated(() => {
      reloadProgress();
    });

    return () => {
      active = false;
      dispose();
    };
  }, [bookId]);

  const saveExercise = useCallback(
    async (scope: ProgressScope, solution: string, state: ProgressState) => {
      await saveExerciseProgress(scope, solution, state);
      setBookProgress((current) =>
        upsertBookProgress(current, scope, solution, state),
      );
    },
    [],
  );

  const getExerciseProgress = useCallback(
    (chapterId: number, lessonId: number, exerciseId: number) => {
      if (!bookProgress) return undefined;
      return bookProgress.chapters
        ?.find((chapter) => chapter.chapter_id === chapterId)
        ?.lessons?.find((savedLesson) => savedLesson.lesson_id === lessonId)
        ?.exercises?.find((saved) => saved.exercise_id === exerciseId);
    },
    [bookProgress],
  );

  const getExerciseStatus = useCallback(
    (
      chapterId: number,
      lessonId: number,
      exerciseId: number,
    ): ProgressStatus => {
      const savedExercise = getExerciseProgress(
        chapterId,
        lessonId,
        exerciseId,
      );
      if (!savedExercise) return "pending";
      return progressStatusByState[savedExercise.state] ?? "pending";
    },
    [getExerciseProgress],
  );

  return (
    <ProgressContext.Provider
      value={{
        bookProgress,
        saveExercise,
        getExerciseProgress,
        getExerciseStatus,
        isLoading,
        isReady: loadedBookId === bookId,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};
