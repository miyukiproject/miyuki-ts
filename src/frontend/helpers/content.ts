import type { LoadedBook } from "../../shared/content/types";
import { invokeElectron } from "./electron";

export const loadBooksContent = () =>
  invokeElectron<LoadedBook[]>("content:load-books");
