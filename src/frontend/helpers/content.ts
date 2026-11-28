import type { Book } from "../components/types/Guide";
import { invokeElectron } from "./electron";

export const loadBooksContent = () => invokeElectron<Map<string, Book>>("content:load-books");
