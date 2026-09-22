import js from "@eslint/js";
import tseslint from "typescript-eslint";

const browserGlobals = Object.fromEntries(
  [
    "AbortController",
    "AbortSignal",
    "alert",
    "Blob",
    "CSS",
    "CustomEvent",
    "DOMParser",
    "document",
    "Event",
    "fetch",
    "getComputedStyle",
    "history",
    "HTMLElement",
    "HTMLSelectElement",
    "IntersectionObserver",
    "location",
    "localStorage",
    "Map",
    "MutationObserver",
    "navigator",
    "Notification",
    "performance",
    "Promise",
    "PushManager",
    "queueMicrotask",
    "requestAnimationFrame",
    "requestIdleCallback",
    "ResizeObserver",
    "setInterval",
    "setTimeout",
    "Set",
    "structuredClone",
    "URL",
    "URLSearchParams",
    "window",
  ].map((name) => [name, "readonly"]),
);

export default tseslint.config(
  {
    ignores: ["dist/**", "node_modules/**", "public/**", "*.mjs", "*.js"],
  },
  {
    files: ["src/**/*.ts", "*.ts"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      globals: browserGlobals,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "no-undef": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
  {
    files: ["tests/**/*.test.ts"],
    extends: [...tseslint.configs.recommended],
    languageOptions: {
      globals: {
        ...browserGlobals,
        afterAll: "readonly",
        afterEach: "readonly",
        beforeAll: "readonly",
        beforeEach: "readonly",
        describe: "readonly",
        expect: "readonly",
        it: "readonly",
        test: "readonly",
        vi: "readonly",
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-floating-promises": "off",
    },
  },
);
