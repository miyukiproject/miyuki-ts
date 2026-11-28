import type { BookOrigin } from "../../shared/content/types";

export type RemoteBookRef = Pick<BookOrigin, "provider" | "repo" | "ref" | "path">;

/**
 * Provider remoto de libros
 *
 * Flujo de actualización:
 * 1. Al arrancar, los libros se cargan desde disco (sin red)
 * 2. En segundo plano, para cada libro con `origin`, se pide
 *    `remoteVersion(origin)` y se compara con `origin.version`
 * 3. Si difieren, `download(origin, dir)` baja el contenido a la biblioteca y
 *    escribe `.miyuki-source.json` con la versión nueva
 *
 * La versión es la nativa del provider (SHA del commit o del tree), así que el autor de la guía no tiene que publicar ningún hash
 */
export interface BookProvider {
  /** clave del provider, coincide con `BookOrigin.provider` */
  readonly name: string;

  /** versión actual en el remoto, sin descargar el contenido */
  remoteVersion(ref: RemoteBookRef): Promise<string>;

  /**
   * descarga el libro a `targetDir` (reemplazando lo que haya) y escribe `.miyuki-source.json`
   * Devuelve el origen escrito
   */
  download(ref: RemoteBookRef, targetDir: string): Promise<BookOrigin>;
}
