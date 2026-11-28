import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContentError, readBookFolder, readBookOrigin } from "./readBookFolder";

// Arma un libro mínimo en disco. Cada test lo modifica para el caso que prueba.
const writeJson = (path: string, data: unknown) => {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, typeof data === "string" ? data : JSON.stringify(data));
};

const language = {
  name: "haskell",
  description: null,
  prompt: "ム ",
  highlight: "haskell",
  parserUrl: "https://example.com/parser.js",
};

const lesson = (name: string) => ({
  name,
  description: "",
  authors: "A",
  exercises: [{ name: "E", type: "reading", description: "" }],
});

let root: string;

const writeBook = () => {
  writeJson(join(root, "metadata.json"), {
    id: "test-book",
    name: "Libro",
    description: "",
    chapters: ["segundo", "primero"],
  });
  for (const chapter of ["primero", "segundo"]) {
    const dir = join(root, "chapters", chapter);
    writeJson(join(dir, "metadata.json"), {
      name: chapter,
      description: "",
      language,
      lessons: ["b", "a"],
    });
    writeJson(join(dir, "lessons", "a.json"), lesson(`${chapter}-a`));
    writeJson(join(dir, "lessons", "b.json"), lesson(`${chapter}-b`));
  }
};

const chapterMetadata = (chapter: string) =>
  join(root, "chapters", chapter, "metadata.json");

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "miyuki-book-"));
  writeBook();
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  vi.restoreAllMocks();
});

describe("readBookFolder", () => {
  it("lee el libro respetando el orden de los metadata", () => {
    const { id, book } = readBookFolder(root);
    expect(id).toBe("test-book");
    expect(book.chapters.map((c) => c.name)).toEqual(["segundo", "primero"]);
    expect(book.chapters[0].lessons.map((l) => l.name)).toEqual([
      "segundo-b",
      "segundo-a",
    ]);
  });

  it("no incluye el id dentro del libro", () => {
    expect(readBookFolder(root).book).not.toHaveProperty("id");
  });

  it("aplica los defaults de los schemas", () => {
    const exercise =
      readBookFolder(root).book.chapters[0].lessons[0].exercises[0];
    expect(exercise.layout).toBe("input_right");
    expect(exercise.expectations).toEqual([]);
  });

  it("falla si una lección listada no existe, indicando el archivo", () => {
    writeJson(chapterMetadata("primero"), {
      name: "primero",
      description: "",
      language,
      lessons: ["a", "no-existe"],
    });
    expect(() => readBookFolder(root)).toThrow(ContentError);
    expect(() => readBookFolder(root)).toThrow(/no-existe\.json: no existe/);
  });

  it("falla con el campo inválido en el mensaje", () => {
    const path = join(root, "chapters", "primero", "lessons", "a.json");
    writeJson(path, {
      ...lesson("x"),
      exercises: [{ name: "E", type: "quiz", description: "" }],
    });
    expect(() => readBookFolder(root)).toThrow(
      /a\.json[\s\S]*exercises\[0\]\.type/,
    );
  });

  it("falla con JSON mal formado", () => {
    writeJson(join(root, "metadata.json"), "{ esto no es json");
    expect(() => readBookFolder(root)).toThrow(/metadata\.json: JSON inválido/);
  });

  it("avisa de lecciones y capítulos que no están listados", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    writeJson(
      join(root, "chapters", "primero", "lessons", "suelta.json"),
      lesson("s"),
    );
    mkdirSync(join(root, "chapters", "borrador"));

    readBookFolder(root);

    const messages = warn.mock.calls.map((call) => String(call[0]));
    expect(messages.some((m) => m.includes("suelta"))).toBe(true);
    expect(messages.some((m) => m.includes("borrador"))).toBe(true);
  });
});

describe("readBookOrigin", () => {
  const originPath = () => join(root, ".miyuki-source.json");

  it("devuelve null si el libro no tiene origen", () => {
    expect(readBookOrigin(root)).toBeNull();
  });

  it("lee y valida el origen", () => {
    const origin = {
      provider: "github",
      repo: "org/guias",
      ref: "main",
      version: "3f2a9c1",
      downloadedAt: "2026-11-28T12:00:00Z",
    };
    writeJson(originPath(), origin);
    expect(readBookOrigin(root)).toEqual(origin);
  });

  it("falla si el origen está incompleto", () => {
    writeJson(originPath(), { provider: "github" });
    expect(() => readBookOrigin(root)).toThrow(
      /\.miyuki-source\.json[\s\S]*version/,
    );
  });
});
