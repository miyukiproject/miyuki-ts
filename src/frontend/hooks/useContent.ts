import { createContext, useContext } from "react";
import type { LoadedBook } from "../../shared/content/types";

export type ContentStatus = "loading" | "ready" | "error";

interface ContentContextType {
  status: ContentStatus;
  error: Error | null;
  books: LoadedBook[];
  activeBookId: string | null;
  setActiveBookId: (id: string) => void;
}

export const ContentContext = createContext<ContentContextType | undefined>(
  undefined,
);

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};

/**
 * Solo se puede usar debajo de <ContentGate>, que garantiza que el contenido terminó de cargar y que hay un libro seleccionado.
 */
export const useActiveBook = (): LoadedBook => {
  const { books, activeBookId } = useContent();
  const active = books.find((loaded) => loaded.id === activeBookId);
  if (!active) {
    throw new Error("useActiveBook must be used within a ContentGate");
  }
  return active;
};
