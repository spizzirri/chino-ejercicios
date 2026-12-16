import js from "@eslint/js";
import globals from "globals";

const recomendado = js.configs.recommended;

export default [
  {
    ignores: [
      "node_modules/**",
      "coverage/**",
      "herramientas/ilustraciones/**",
      "seed/**",
      "web/audio/**",
    ],
  },
  {
    files: ["web/js/**/*.js"],
    ...recomendado,
    languageOptions: {
      globals: { ...globals.browser },
      ecmaVersion: 2024,
      sourceType: "module",
    },
    rules: {
      ...recomendado.rules,
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
          caughtErrors: "none",
        },
      ],
      "no-control-regex": "off",
    },
  },
  {
    files: ["web/sw.js"],
    ...recomendado,
    languageOptions: {
      globals: { ...globals.serviceworker, ...globals.browser },
      ecmaVersion: 2024,
      sourceType: "script",
    },
    rules: {
      ...recomendado.rules,
      "no-empty": ["error", { allowEmptyCatch: true }],
    },
  },
  {
    files: ["worker/**/*.{js,mjs}"],
    ...recomendado,
    languageOptions: {
      globals: { ...globals.serviceworker },
      ecmaVersion: 2024,
      sourceType: "module",
    },
    rules: {
      ...recomendado.rules,
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
          caughtErrors: "none",
        },
      ],
      "no-control-regex": "off",
    },
  },
  {
    files: [
      "pruebas/**/*.mjs",
      "scripts/**/*.{js,mjs}",
      "herramientas/**/*.mjs",
    ],
    ...recomendado,
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      ecmaVersion: 2024,
      sourceType: "module",
    },
    rules: {
      ...recomendado.rules,
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          ignoreRestSiblings: true,
          caughtErrors: "none",
        },
      ],
      "no-control-regex": "off",
    },
  },
];
