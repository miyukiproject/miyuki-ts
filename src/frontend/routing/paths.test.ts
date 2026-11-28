import { describe, expect, it } from "vitest";
import { parseIndex, paths } from "./paths";

describe("parseIndex", () => {
  it.each([
    ["0", 0],
    ["12", 12],
  ])("parsea %j como %i", (param, expected) => {
    expect(parseIndex(param)).toBe(expected);
  });

  it.each([undefined, "", "-1", "1.5", "abc", "1a", " 1"])("rechaza %j", (param) => {
    expect(parseIndex(param)).toBeNull();
  });
});

describe("paths", () => {
  it("arma las rutas anidadas", () => {
    expect(paths.chapter(0)).toBe("/chapters/0");
    expect(paths.appendix(1)).toBe("/chapters/1/appendix");
    expect(paths.lesson(0, 2)).toBe("/chapters/0/lessons/2");
    expect(paths.exercise(0, 2, 3)).toBe("/chapters/0/lessons/2/exercises/3");
  });
});
