import { readdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import type { Book, Chapter } from "../frontend/components/types/Guide";
import type { Lesson } from "../frontend/components/types/Lesson";
import { ensureDirectory, miyukiPath } from "./progress";
import { hashElement } from "folder-hash";

export async function loadBooks(): Promise<Map<string, Book>> {
  const contentPath = "./src/content/";
  const booksPath = readdirSync(contentPath).map((p) => join(contentPath, p));
  const books: Book[] = booksPath.map(loadBook);

  const booksByHash = new Map<string, Book>();

  await Promise.all(
    booksPath.map(async (path, i) => {
      try {
        const hash = await hashElement(path, {
          files: { include: ["*.json"] },
        });
        booksByHash.set(hash.hash.toString(), books[i]);
      } catch (e) {
        console.error(e);
      }
    }),
  );

  console.log(booksByHash);

  writeBooksMap(booksByHash);
  return booksByHash;
}

/* function listBooks(params: type): Book[] {
  const path = join(miyukiPath(), "books.json");
  return JSON.parse(readFileSync(p ath))
} */

function writeBooksMap(books: Map<string, Book>): void {
  const path = join(miyukiPath(), "books");
  for (const [hash, book] of books) {
    const bookPath = join(path, hash + ".json");
    ensureDirectory(dirname(bookPath));
    writeFileSync(bookPath, JSON.stringify(book, null, 2), "utf-8");
  }
}

type BookMetadata = Omit<Chapter, "chapters">;
function loadBook(path: string): Book {
  const metadata = loadJson<BookMetadata>(join(path, "metadata.json"));
  const chaptersPath = join(path, "chapters");
  const chapters = readdirSync(chaptersPath).map((p) => join(chaptersPath, p));

  const book: Book = {
    ...metadata,
    chapters: chapters.map(loadChapter),
  };
  return book;
}

type ChapterMetadata = Omit<Chapter, "lessons">;
function loadChapter(path: string): Chapter {
  const metadata = loadJson<ChapterMetadata>(join(path, "metadata.json"));

  const lessons = listLessons(join(path, "lessons"));

  const chapter: Chapter = {
    ...metadata,
    lessons: lessons.map(loadJson<Lesson>),
  };

  return chapter;
}

function loadJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf-8"));
}

function listLessons(dir: string): string[] {
  return readdirSync(dir).map((lesson) => join(dir, lesson));
}
