import { createContext, useContext } from "react";
import {
  ProgressScope,
  StoredBookProgress,
  StoredExerciseProgress,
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

export const ProgressContext = createContext<ProgressContextType | undefined>(
  undefined,
);

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};
