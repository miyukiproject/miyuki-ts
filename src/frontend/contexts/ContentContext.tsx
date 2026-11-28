import React, { useState, useEffect, useMemo, ReactNode } from "react";
import type { LoadedBook } from "../../shared/content/types";
import { loadBooksContent } from "../helpers/content";
import { ContentContext, ContentStatus } from "../hooks/useContent";

export const ContentProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [status, setStatus] = useState<ContentStatus>("loading");
  const [error, setError] = useState<Error | null>(null);
  const [books, setBooks] = useState<LoadedBook[]>([]);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    loadBooksContent()
      .then((loadedBooks) => {
        if (!active) return;
        setBooks(loadedBooks);
        setActiveBookId(loadedBooks[0]?.id ?? null);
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
