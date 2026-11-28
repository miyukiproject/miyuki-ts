import type { ExerciseLayout } from "../../shared/content/types";

type Layout = {
  text: Record<ExerciseLayout, string>;
  container: Record<ExerciseLayout, string>;
};

export const layout: Layout = {
  text: {
    input_right: "w-full lg:w-1/2",
    input_bottom: "w-full",
  },
  container: {
    input_right: "flex flex-col lg:flex-row",
    input_bottom: "flex flex-col",
  },
};
