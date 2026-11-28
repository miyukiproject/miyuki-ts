import { existsSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { app } from "electron";
import type { LoadedBook } from "../../shared/content/types";
import { miyukiPath } from "../progress";
import { readBookFolder, readBookOrigin } from "./readBookFolder";

export type BookRef = {
  source: string;
  path: string;
};

/**
 * Fuente local de Books. Se lee entera en cada arranque, sin uso de red
 */
export interface BookSource {
  readonly name: string;
  list(): Promise<BookRef[]>;
  load(ref: BookRef): Promise<LoadedBook>;
}

/** Fuente que lee cada subcarpeta de `root` como un libro */
export class FolderSource implements BookSource {
  constructor(
    readonly name: string,
    private readonly root: string,
  ) {}

  async list(): Promise<BookRef[]> {
    if (!existsSync(this.root)) return [];

    return readdirSync(this.root)
      .map((entry) => join(this.root, entry))
      .filter((path) => statSync(path).isDirectory())
      .map((path) => ({ source: this.name, path }));
  }

  async load(ref: BookRef): Promise<LoadedBook> {
    const { id, book } = readBookFolder(ref.path);
    return { id, book, origin: readBookOrigin(ref.path) };
  }
}

/**
 * Guías incluidas con el empaquetado. Esto pensado para zonas con mala conexión.
 */
export const bundledSource = () =>
  new FolderSource(
    "bundled",
    app.isPackaged
      ? join(process.resourcesPath, "content")
      : join(app.getAppPath(), "src", "content"),
  );

export const librarySource = () =>
  new FolderSource("library", join(miyukiPath(), "books"));
