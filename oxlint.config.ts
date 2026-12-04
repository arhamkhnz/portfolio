import { defineConfig } from "oxlint";

export default defineConfig({
  ignorePatterns: [".next/**", "next-env.d.ts", "dist/**", "out/**", "build/**", "coverage/**"],
  plugins: ["react", "typescript", "oxc", "nextjs"],
  rules: {
    "nextjs/no-img-element": "off",
    "react/rules-of-hooks": "error",
  },
});
