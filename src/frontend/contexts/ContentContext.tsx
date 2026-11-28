import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import type { Book } from "../components/types/Guide";
import { loadBooksContent } from "../helpers/content";

export type ContentStatus = "loading" | "ready" | "error";

interface ContentContextType {
  status: ContentStatus;
  error: Error | null;
  books: Map<string, Book>;
  activeBookId: string | null;
  setActiveBookId: (id: string) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [status, setStatus] = useState<ContentStatus>("loading");
  const [error, setError] = useState<Error | null>(null);
  const [books, setBooks] = useState<Map<string, Book>>(new Map());
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    loadBooksContent()
      .then((loadedBooks) => {
        if (!active) return;
        setBooks(loadedBooks);
        setActiveBookId(loadedBooks.keys().next().value ?? null);
        setStatus("ready");
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err : new Error(String(err)));
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({ status, error, books, activeBookId, setActiveBookId }),
    [status, error, books, activeBookId],
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
};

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
export const useActiveBook = (): { id: string; book: Book } => {
  const { books, activeBookId } = useContent();
  const book = activeBookId ? books.get(activeBookId) : undefined;
  if (!activeBookId || !book) {
    throw new Error("useActiveBook must be used within a ContentGate");
  }
  return { id: activeBookId, book };
};
