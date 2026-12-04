import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 120,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  jsxSingleQuote: false,
  quoteProps: "as-needed",
  trailingComma: "all",
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: "always",
  endOfLine: "lf",
  insertFinalNewline: true,
  objectWrap: "preserve",
  embeddedLanguageFormatting: "auto",
  sortImports: {
    customGroups: [{ groupName: "react", elementNamePattern: ["react", "react/**", "react-dom", "react-dom/**"] }],
    internalPattern: ["@/"],
    groups: [
      "react",
      "builtin",
      "external",
      ["internal", "subpath"],
      ["parent", "sibling", "index"],
      "style",
      "unknown",
    ],
  },
  sortPackageJson: false,
});
