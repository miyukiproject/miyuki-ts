import type { LoadedBook } from "../../shared/content/types";
import { BookSource, bundledSource, librarySource } from "./sources";

/**
 * Carga los libros de todas las fuentes.
 */
export async function loadBooks(
  sources: BookSource[] = [bundledSource(), librarySource()],
): Promise<LoadedBook[]> {
  const byId = new Map<string, LoadedBook>();

  for (const source of sources) {
    for (const ref of await source.list()) {
      try {
        const loaded = await source.load(ref);
        if (byId.has(loaded.id)) {
          console.info(
            `[content] "${loaded.id}" de ${source.name} reemplaza a una copia anterior`,
          );
        }
        byId.set(loaded.id, loaded);
      } catch (error) {
        console.error(
          `[content] no se pudo cargar ${ref.path} (${source.name}):`,
          error,
        );
      }
    }
  }

  return [...byId.values()];
}
