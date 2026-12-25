import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

function forbid(folders, message) {
  return { "no-restricted-imports": ["error", { patterns: [{ group: folders, message }] }] };
}

export default [
  { ignores: ["dist"] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }] },
  },
  {
    files: ["src/shared/**"],
    rules: forbid(["@/app/*", "@/features/*"], "shared must not know about app or features."),
  },
  {
    files: ["src/features/rates/**"],
    rules: forbid(["@/app/*", "@/features/contact/*"], "A feature must not import app or another feature."),
  },
  {
    files: ["src/features/contact/**"],
    rules: forbid(["@/app/*", "@/features/rates/*"], "A feature must not import app or another feature."),
  },
  {
    files: ["*.config.js"],
    languageOptions: { globals: globals.node },
  },
];
