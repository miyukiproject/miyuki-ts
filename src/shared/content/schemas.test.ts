import { describe, expect, it } from "vitest";
import {
  BookMetadataSchema,
  BookOriginSchema,
  ChapterMetadataSchema,
  ExerciseSchema,
  LessonSchema,
} from "./schemas";

const exercise = {
  name: "Los números",
  type: "problem",
  description: "Definí `siguiente`",
  test: "it ...",
};

const language = {
  name: "haskell",
  description: null,
  prompt: "ム ",
  highlight: "haskell",
  parserUrl: "https://example.com/parser.js",
};

describe("ExerciseSchema", () => {
  it("aplica defaults a los campos opcionales", () => {
    const parsed = ExerciseSchema.parse(exercise);
    expect(parsed.layout).toBe("input_right");
    expect(parsed.extra_visible).toBe(false);
    expect(parsed.expectations).toEqual([]);
  });

  it("acepta ejercicios de lectura sin test ni default_content", () => {
    const { test: _test, ...reading } = exercise;
    expect(ExerciseSchema.safeParse({ ...reading, type: "reading" }).success).toBe(true);
  });

  it("rechaza tipos y layouts desconocidos", () => {
    expect(ExerciseSchema.safeParse({ ...exercise, type: "quiz" }).success).toBe(false);
    expect(ExerciseSchema.safeParse({ ...exercise, layout: "input_left" }).success).toBe(false);
  });

  it("exige args de expectations como strings", () => {
    const withArgs = (args: unknown) => ({
      ...exercise,
      expectations: [{ binding: "f", inspection: "Uses", args }],
    });
    expect(ExerciseSchema.safeParse(withArgs(["g"])).success).toBe(true);
    expect(ExerciseSchema.safeParse(withArgs([1])).success).toBe(false);
  });
});

describe("LessonSchema", () => {
  it("permite language opcional (clave del registry de parsers)", () => {
    const lesson = { name: "L", description: "", authors: "A", exercises: [exercise] };
    expect(LessonSchema.parse(lesson).language).toBeUndefined();
    expect(LessonSchema.parse({ ...lesson, language: "haskell" }).language).toBe("haskell");
  });
});

describe("BookMetadataSchema", () => {
  const book = { id: "pdep-utn", name: "Pdep", description: "", chapters: ["haskell"] };

  it("acepta un id válido", () => {
    expect(BookMetadataSchema.safeParse(book).success).toBe(true);
  });

  it.each(["Pdep", "pdep utn", "-pdep", "", "pdep/utn"])("rechaza el id %j", (id) => {
    expect(BookMetadataSchema.safeParse({ ...book, id }).success).toBe(false);
  });

  it("exige al menos un capítulo", () => {
    expect(BookMetadataSchema.safeParse({ ...book, chapters: [] }).success).toBe(false);
  });

  it.each(["../otro", "a/b", "a\\b", ".", ".."])(
    "rechaza la entrada %j (no es un nombre)",
    (entry) => {
      expect(BookMetadataSchema.safeParse({ ...book, chapters: [entry] }).success).toBe(false);
    },
  );
});

describe("ChapterMetadataSchema", () => {
  it("exige language y al menos una lección", () => {
    const chapter = { name: "C", description: "", language, lessons: ["01"] };
    expect(ChapterMetadataSchema.safeParse(chapter).success).toBe(true);
    expect(ChapterMetadataSchema.safeParse({ ...chapter, lessons: [] }).success).toBe(false);
    const { language: _language, ...noLanguage } = chapter;
    expect(ChapterMetadataSchema.safeParse(noLanguage).success).toBe(false);
  });
});

describe("BookOriginSchema", () => {
  const origin = {
    provider: "github",
    repo: "org/guias",
    ref: "main",
    version: "3f2a9c1",
    downloadedAt: "2026-11-28T12:00:00Z",
  };

  it("acepta un origen completo, con path opcional", () => {
    expect(BookOriginSchema.safeParse(origin).success).toBe(true);
    expect(BookOriginSchema.safeParse({ ...origin, path: "book-1" }).success).toBe(true);
  });

  it("exige la versión", () => {
    const { version: _version, ...noVersion } = origin;
    expect(BookOriginSchema.safeParse(noVersion).success).toBe(false);
  });
});
