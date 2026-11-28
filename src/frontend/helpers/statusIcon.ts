import { ProgressStatus } from "../ProgressStatus";

export function statusIcon(status: ProgressStatus) {
  const colorClass = (() => {
    switch (status) {
      case "passed":
        return "text-green-500";
      case "warning":
        return "text-yellow-500";
      case "failed":
      case "error":
        return "text-red-500";
      default:
        return "text-gray-400";
    }
  })();
  return colorClass;
}
