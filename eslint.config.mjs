import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next already registers eslint-plugin-jsx-a11y. Its strict preset
// is read from that same plugin object, so no second copy is installed.
const jsxA11y = nextVitals.map((config) => config.plugins?.["jsx-a11y"]).find(Boolean);
if (!jsxA11y) throw new Error("eslint-config-next no longer registers jsx-a11y");

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // WCAG enforcement: the full jsx-a11y strict preset (CLAUDE.md §4).
      ...jsxA11y.flatConfigs.strict.rules,
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "@next/next/no-html-link-for-pages": "error",
      "@next/next/no-img-element": "error",
      "jsx-a11y/anchor-ambiguous-text": "error",
    },
  },
  {
    files: ["scripts/**"],
    rules: { "no-console": "off" },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "references/**",
    ".browser-check/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
