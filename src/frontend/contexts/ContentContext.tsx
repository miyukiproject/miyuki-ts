import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import type { Book, Chapter } from "../components/types/Guide";
import { loadBooksContent } from "../helpers/content";
import { Lesson } from "../components/types/Lesson";
import { Exercise } from "../components/types/Exercise";

interface ContentContextType {
  books: Map<string, Book>;
  isLoading: boolean;
  error: Error | null;
  activeBookId: string;
  setActiveBookId: Dispatch<SetStateAction<string>>;
  getBook: () => Book | undefined
  getChapter: (id?: string | number) => Chapter | undefined;
  getLesson: (id?: string | number, chId?: string | number) => Lesson | undefined;
  getExercise: (id?: string | number, chId?: string | number, leId?: string | number) => Exercise | undefined;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [books, setBooks] = useState<Map<string, Book>>(new Map());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [activeBookId, setActiveBookId] = useState<string>("AsB6GTicRoNpX8s3C+6rbPY7scg=");

  useEffect(() => {
    setIsLoading(true)
    let active = true;
    loadBooksContent()
      .then((loadedBooks) => {
        if (!active) return;
        setBooks(loadedBooks);
        const firstKey = Array.from(loadedBooks.keys())[0];
        if (firstKey) {
          setActiveBookId(firstKey);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to load books content", err);
        setError(err instanceof Error ? err : new Error(String(err)));
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const getBook = () => books.get(activeBookId)
  const getChapter = (id?: string | number) => getBook()?.chapters[Number(id)];
  const getLesson = (id?: string | number, chId?: string | number) => getChapter(chId)?.lessons[Number(id)];
  const getExercise = (id?: string | number, chId?: string | number, leId?: string | number) =>
    getLesson(leId, chId)?.exercises[Number(id)];

  return (
    <ContentContext.Provider
      value={{
        books,
        isLoading,
        error,
        activeBookId,
        setActiveBookId,
        getBook,
        getChapter,
        getLesson,
        getExercise,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};
