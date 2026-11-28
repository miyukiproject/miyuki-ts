import { TestReport } from "yukigo";
import { ExerciseResult } from "../model/common";
import { ProgressStatus } from "../ProgressStatus";
import { ProgressState } from "../model/progress";

export const resultStatus = (reports: TestReport[]) =>
  reports.every((res) => res.status === "passed")
    ? "passed"
    : reports.every((res) => res.status === "error")
      ? "error"
      : "failed";

export const statusFromResult = (
  { tests, expectations, error }: ExerciseResult,
  processing = false,
): ProgressStatus | null => {
  if (processing) return "processing";
  if (error) return "error";
  if (!tests) return null; // todavia no ejecuto, asi se muestra el estado anterior

  const testsStatus = resultStatus(tests);
  if (testsStatus !== "passed") return testsStatus;

  return expectations?.some((r) => !r.passed) ? "warning" : "passed";
};

export const statusToProgressState = (
  status: ProgressStatus,
): ProgressState | null => {
  switch (status) {
    case "passed":
      return "passed";
    case "warning":
      return "passed_with_warnings";
    case "failed":
    case "error":
      return "error";
    default:
      return null; // no guardamos pendiente o procesado
  }
};
