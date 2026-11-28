import { createContext, useContext } from "react";
import { ExerciseResult, PlaygroundView } from "../model/common";
import { ProgressStatus } from "../ProgressStatus";
import type { Exercise } from "../../shared/content/types";

export interface PlaygroundContextType {
  code: string;
  setCode: (code: string) => void;
  results: ExerciseResult;
  processing: boolean;
  changeToEditor: () => void;
  changeToConsole: () => void;
  changeToLibrary: () => void;
  isPlayground: boolean;
  isReading: boolean;
  playgroundView: PlaygroundView;
  setPlaygroundView: (view: PlaygroundView) => void;
  exercise: Exercise;
  submit: () => void;
  reset: () => void;
  isNextVisible: boolean
  status: ProgressStatus | null
}

export const PlaygroundContext = createContext<PlaygroundContextType | undefined>(
  undefined,
);

export function usePlayground() {
  const context = useContext(PlaygroundContext);
  if (!context)
    throw new Error("usePlayground debe usarse dentro de PlaygroundProvider");
  return context;
}
