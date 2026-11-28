import { Exercise, Expectation } from "./Exercise";

export interface Lesson {
  name: string;
  description: string;
  language: string;
  authors: string;
  corollary: string;
  expectations: Expectation[];
  exercises: Exercise[];
}
