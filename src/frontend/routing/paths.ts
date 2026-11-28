// Rutas de la app. Los índices son 0-based (posición en el array del libro)
// en la UI se muestran como índice + 1

export const paths = {
  book: () => "/",
  chapter: (chapter: number) => `/chapters/${chapter}`,
  appendix: (chapter: number) => `/chapters/${chapter}/appendix`,
  lesson: (chapter: number, lesson: number) =>
    `/chapters/${chapter}/lessons/${lesson}`,
  exercise: (chapter: number, lesson: number, exercise: number) =>
    `/chapters/${chapter}/lessons/${lesson}/exercises/${exercise}`,
};

/** Parsea un param de ruta a índice. Devuelve null si no es un entero >= 0. */
export const parseIndex = (param: string | undefined): number | null =>
  param !== undefined && /^\d+$/.test(param) ? Number(param) : null;
