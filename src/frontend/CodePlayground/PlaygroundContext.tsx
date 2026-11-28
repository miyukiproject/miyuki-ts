import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ExerciseResult, PlaygroundView } from "../model/common";
import { useYukigo } from "../hooks/useYukigo";
import { ProgressScope, loadExerciseProgress } from "../helpers/progressStorage";
import { ProgressStatus } from "../ProgressStatus";
import { Exercise } from "../components/types/Exercise";
import { useProgress } from "../contexts/ProgressContext";
import { resultStatus, statusFromResult, statusToProgressState } from "../helpers/exerciseStatus";

interface PlaygroundContextType {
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

const baseResult: ExerciseResult = {
  tests: null,
  expectations: null,
  error: null,
};

export function PlaygroundProvider({
  exercise,
  progressScope,
  children,
}: {
  exercise: Exercise;
  progressScope: ProgressScope;
  children: ReactNode;
}) {
  const isPlayground = useMemo(
    () => exercise.type === "playground",
    [exercise],
  );
  const isReading = useMemo(() => exercise.type === "reading", [exercise]);
  const resetView = useCallback(() => (isPlayground ? "console" : "editor"), [isPlayground]);

  const { runTests, runAnalysis } = useYukigo();
  const [code, setCode] = useState<string>(exercise.default_content ?? "");
  const [processing, setProcessing] = useState<boolean>(false);
  const { saveExercise } = useProgress()

  // si hay progreso hecho en el ejercicio esto deberia estar en true
  const [isNextVisible, setNextVisible] = useState<boolean>(isReading || isPlayground)
  
  const [playgroundView, setPlaygroundView] =
    useState<PlaygroundView>(resetView());

  const [results, setResults] = useState<ExerciseResult>({
    expectations: null,
    error: null,
    tests: null,
  });

  const status = useMemo(
  () => statusFromResult(results, processing),
  [results, processing],
);

  const changeToEditor = useCallback(() => setPlaygroundView("editor"), []);

  const changeToConsole = useCallback(() => setPlaygroundView("console"), []);

  const changeToLibrary = useCallback(() => setPlaygroundView("library"), []);

  const reset = useCallback(() => {
    setProcessing(false);
    setResults(baseResult);
    setPlaygroundView(resetView());
    setCode(exercise.default_content ?? "");
    setNextVisible(isReading || isPlayground)
  }, [exercise.default_content, resetView]);

  useEffect(() => {
    reset();
  }, [exercise, reset]);

  useEffect(() => {
    let active = true;

    void loadExerciseProgress(progressScope).then((savedProgress) => {
      if (!active || !savedProgress) {
        return;
      }

      setCode(savedProgress.solution);
      setNextVisible(true);
    }).catch(() => undefined);

    return () => {
      active = false;
    };
  }, [progressScope]);

  const submit = useCallback(() => {
    setProcessing(true);
    setResults(baseResult);
    try {
      const { ast, testResults } = runTests(
        code,
        exercise.extra ?? "",
        exercise.test,
      );
      const testsStatus = resultStatus(testResults);

      const expectations =
        testsStatus === "passed"
          ? runAnalysis(ast, exercise.expectations)
          : null;

      const nextResults = { tests: testResults, expectations, error: null };
      setResults(nextResults);

      const status = statusFromResult(nextResults);
      const state = status && statusToProgressState(status);
      if (state) {
        void saveExercise(progressScope, code, state);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setResults((results) => ({
        ...results,
        error,
      }));
      void saveExercise(progressScope, code, "error");
    } finally {
      setTimeout(() => {
        setProcessing(false);
        setNextVisible(true)
      }, 400); // delay artificial para dar la sensacion de carga
      // miyuki is just too fast bro...
    }
  }, [code, exercise, runTests, runAnalysis, progressScope, saveExercise]);

  const value = useMemo(
    () => ({
      code,
      setCode,
      results,
      processing,
      changeToConsole,
      changeToEditor,
      changeToLibrary,
      isPlayground,
      isReading,
      playgroundView,
      isNextVisible,
      setPlaygroundView,
      exercise,
      submit,
      reset,
      status
    }),
    [
      code,
      results,
      processing,
      changeToConsole,
      changeToEditor,
      changeToLibrary,
      isPlayground,
      isReading,
      playgroundView,
      isNextVisible,
      exercise,
      submit,
      reset,
      status
    ],
  );

  return (
    <PlaygroundContext.Provider value={value}>
      {children}
    </PlaygroundContext.Provider>
  );
}

