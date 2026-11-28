import { z } from "zod";

export const ExpectationSchema = z.object({
  binding: z.string(),
  inspection: z.string(),
  args: z.array(z.string()).optional(),
  expected: z.boolean().optional(),
});

export const ExerciseTypeSchema = z.enum(["reading", "problem", "playground"]);
export const ExerciseLayoutSchema = z.enum(["input_right", "input_bottom"]);

export const ExerciseSchema = z.object({
  name: z.string(),
  type: ExerciseTypeSchema,
  layout: ExerciseLayoutSchema.default("input_right"),
  description: z.string(),
  locale: z.string().optional(),
  test: z.string().optional(),
  default_content: z.string().optional(),
  hint: z.string().optional(),
  extra: z.string().optional(),
  extra_visible: z.boolean().default(false),
  expectations: z.array(ExpectationSchema).default([]),
  corollary: z.string().optional(),
  teacher_info: z.string().optional(),
});

export const LanguageSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  prompt: z.string(),
  highlight: z.string(),
  parserUrl: z.string(),
});

export const LessonSchema = z.object({
  name: z.string(),
  description: z.string(),
  authors: z.string(),
  language: z.string().optional(), // clave del registry de parsers, sino se usa el lenguaje del capítulo.
  corollary: z.string().optional(),
  expectations: z.array(ExpectationSchema).default([]),
  exercises: z.array(ExerciseSchema),
});

const EntryNameSchema = z
  .string()
  .min(1)
  .refine((name) => !/[\\/]/.test(name) && name !== "." && name !== "..", {
    message: "Debe ser un nombre de archivo o carpeta, no una ruta",
  });

export const ChapterMetadataSchema = z.object({
  name: z.string(),
  description: z.string(),
  appendix: z.string().optional(),
  imageUrl: z.string().optional(),
  language: LanguageSchema,
  lessons: z.array(EntryNameSchema).min(1),
});

export const BookMetadataSchema = z.object({
  id: z
    .string()
    .regex(
      /^[a-z0-9][a-z0-9._-]*$/,
      "Solo minúsculas, números, '.', '_' y '-'",
    ),
  name: z.string(),
  description: z.string(),
  authors: z.string().optional(),
  chapters: z.array(EntryNameSchema).min(1),
});

export const ChapterSchema = ChapterMetadataSchema.extend({
  lessons: z.array(LessonSchema),
});

export const BookSchema = BookMetadataSchema.omit({ id: true }).extend({
  chapters: z.array(ChapterSchema),
});

// De dónde se descargó un libro. Lo escribe el provider al descargar, en `<libro>/.miyuki-source.json`
// El autor de la guía no lo escribe nunca
// Los libros sin este archivo (por ejemplo `src/content` en dev) no tienen origen y no se actualizan.
export const BookOriginSchema = z.object({
  /** Clave del provider que lo descargó, por ejemplo "github". */
  provider: z.string().min(1),
  /** Repositorio en el formato del provider, por ejemplo "org/repo". */
  repo: z.string().min(1),
  /** Rama o tag que se sigue. */
  ref: z.string().min(1),
  /** Subcarpeta del repo donde está el libro, si no está en la raíz. */
  path: z.string().optional(),
  /** Versión nativa del provider (SHA del commit o del tree) al descargar. */
  version: z.string().min(1),
  /** Fecha de descarga en ISO 8601. */
  downloadedAt: z.string(),
});
