import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { basename, extname, join } from "path";
import { z } from "zod";
import {
  BookMetadataSchema,
  BookOriginSchema,
  ChapterMetadataSchema,
  LessonSchema,
} from "../../shared/content/schemas";
import type {
  Book,
  BookOrigin,
  Chapter,
  Lesson,
} from "../../shared/content/types";

export class ContentError extends Error {
  constructor(
    readonly path: string,
    detail: string,
  ) {
    super(`${path}: ${detail}`);
    this.name = "ContentError";
  }
}

function readFile(path: string) {
  try {
    return JSON.parse(readFileSync(path, "utf-8"));
  } catch (e) {
    throw new ContentError(path, `JSON inválido (${(e as Error).message})`);
  }
}

// lee un JSON y valida contra un shcema provisto
function readJson<S extends z.ZodType>(path: string, schema: S): z.output<S> {
  if (!existsSync(path)) throw new ContentError(path, "no existe");

  const result = schema.safeParse(readFile(path));

  if (!result.success) {
    throw new ContentError(path, `\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

// avisa de entradas en disco que no están listadas en el metadata
function warnUnlisted(dir: string, present: string[], listed: string[]) {
  const unlisted = present.filter((name) => !listed.includes(name));
  if (unlisted.length > 0) {
    console.warn(
      `[content] ${dir}: se ignoran entradas no listadas en metadata.json: ${unlisted.join(", ")}`,
    );
  }
}

function readLesson(lessonsDir: string, name: string): Lesson {
  return readJson(join(lessonsDir, `${name}.json`), LessonSchema);
}

function readChapter(chapterDir: string): Chapter {
  const metadata = readJson(
    join(chapterDir, "metadata.json"),
    ChapterMetadataSchema,
  );
  const lessonsDir = join(chapterDir, "lessons");

  const present = existsSync(lessonsDir)
    ? readdirSync(lessonsDir)
        .filter((file) => extname(file) === ".json")
        .map((file) => basename(file, ".json"))
    : [];
  warnUnlisted(lessonsDir, present, metadata.lessons);

  return {
    ...metadata,
    lessons: metadata.lessons.map((name) => readLesson(lessonsDir, name)),
  };
}

/**
 * Lee y valida un libro desde una carpeta
 */
export function readBookFolder(bookDir: string): { id: string; book: Book } {
  const { id, ...metadata } = readJson(
    join(bookDir, "metadata.json"),
    BookMetadataSchema,
  );
  const chaptersDir = join(bookDir, "chapters");

  const present = existsSync(chaptersDir)
    ? readdirSync(chaptersDir).filter((entry) =>
        statSync(join(chaptersDir, entry)).isDirectory(),
      )
    : [];
  warnUnlisted(chaptersDir, present, metadata.chapters);

  return {
    id,
    book: {
      ...metadata,
      chapters: metadata.chapters.map((name) =>
        readChapter(join(chaptersDir, name)),
      ),
    },
  };
}

/** Nombre del archivo que escribe el provider al descargar un libro. */
export const ORIGIN_FILE = ".miyuki-source.json";

/** Origen del libro, o null si no fue descargado por un provider. */
export function readBookOrigin(bookDir: string): BookOrigin | null {
  const path = join(bookDir, ORIGIN_FILE);
  return existsSync(path) ? readJson(path, BookOriginSchema) : null;
}
