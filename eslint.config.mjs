import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

const base = {
  extends: [js.configs.recommended, ...tseslint.configs.recommended, prettier],
  languageOptions: {
    ecmaVersion: 2020,
  },
  rules: {
    "@typescript-eslint/no-unused-vars": [
      "warn",
      { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
    ],
  },
};

export default defineConfig([
  {
    ignores: [
      "dist",
      "dists",
      "build",
      "node_modules",
      "tailwind.config.js",
      "postcss.config.js",
    ],
  },

  // React
  {
    ...base,
    files: ["src/frontend/**/*.{ts,tsx}", "vite.config.ts"],
    extends: [
      ...base.extends,
      reactHooks.configs.flat["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: { ...base.languageOptions, globals: globals.browser },
  },

  // Electron
  {
    ...base,
    files: ["src/electron/**/*.ts"],
    languageOptions: { ...base.languageOptions, globals: globals.node },
  },

  // Shared
  {
    ...base,
    files: ["src/shared/**/*.ts"],
  },
]);
