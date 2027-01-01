import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import oneComponentPerFile from "../../tooling/eslint/rules/web/one-component-per-file.mjs";
import noLocalTypes from "../../tooling/eslint/rules/web/no-local-types.mjs";
import logicInHookFile from "../../tooling/eslint/rules/web/logic-in-hook-file.mjs";
import maxOneHookCall from "../../tooling/eslint/rules/web/max-one-hook-call.mjs";
import constantsInConstantsFile from "../../tooling/eslint/rules/web/constants-in-constants-file.mjs";
import maxRelativeImportDepth from "../../tooling/eslint/rules/web/max-relative-import-depth.mjs";
import noDefaultExport from "../../tooling/eslint/rules/web/no-default-export.mjs";
import noReExport from "../../tooling/eslint/rules/web/no-re-export.mjs";
import noJsxComments from "../../tooling/eslint/rules/web/no-jsx-comments.mjs";
import kebabCaseTsxFiles from "../../tooling/eslint/rules/web/kebab-case-tsx-files.mjs";
import singleLineImports from "../../tooling/eslint/rules/web/single-line-imports.mjs";
import typesInTypesFile from "../../tooling/eslint/rules/web/types-in-types-file.mjs";
import oneExportPerTsx from "../../tooling/eslint/rules/web/one-export-per-tsx.mjs";
import contiguousImports from "../../tooling/eslint/rules/web/contiguous-imports.mjs";
import oneRootFunctionInTsx from "../../tooling/eslint/rules/web/one-root-function-in-tsx.mjs";
import componentArrowFunction from "../../tooling/eslint/rules/web/component-arrow-function.mjs";
import prefixedLineComments from "../../tooling/eslint/rules/web/prefixed-line-comments.mjs";
import nativeTailwindSizes from "../../tooling/eslint/rules/web/native-tailwind-sizes.mjs";
import noImportAssertions from "../../tooling/eslint/rules/web/no-import-assertions.mjs";
import noEmptyFile from "../../tooling/eslint/rules/web/no-empty-file.mjs";
import singleLineFunctionParams from "../../tooling/eslint/rules/web/single-line-function-params.mjs";
import requireServerOnlyGuard from "../../tooling/eslint/rules/web/require-server-only-guard.mjs";
import noServerImportInClient from "../../tooling/eslint/rules/web/no-server-import-in-client.mjs";
import designTokens from "../../tooling/eslint/rules/web/design-tokens.mjs";
import { planWords } from "../../tooling/eslint/plan-words.mjs";
import { DESIGN_DEBT } from "../../tooling/eslint/web-design-debt.mjs";
import { LARGE_FILE_LIMITS } from "../../tooling/eslint/web-large-files.mjs";

const brinnLocal = {
  rules: {
    "one-component-per-file": oneComponentPerFile,
    "no-local-types": noLocalTypes,
    "logic-in-hook-file": logicInHookFile,
    "max-one-hook-call": maxOneHookCall,
    "constants-in-constants-file": constantsInConstantsFile,
    "max-relative-import-depth": maxRelativeImportDepth,
    "no-default-export": noDefaultExport,
    "no-re-export": noReExport,
    "no-jsx-comments": noJsxComments,
    "kebab-case-tsx-files": kebabCaseTsxFiles,
    "single-line-imports": singleLineImports,
    "types-in-types-file": typesInTypesFile,
    "one-export-per-tsx": oneExportPerTsx,
    "contiguous-imports": contiguousImports,
    "one-root-function-in-tsx": oneRootFunctionInTsx,
    "component-arrow-function": componentArrowFunction,
    "prefixed-line-comments": prefixedLineComments,
    "native-tailwind-sizes": nativeTailwindSizes,
    "no-import-assertions": noImportAssertions,
    "no-empty-file": noEmptyFile,
    "single-line-function-params": singleLineFunctionParams,
    "require-server-only-guard": requireServerOnlyGuard,
    "no-server-import-in-client": noServerImportInClient,
    "design-tokens": designTokens,
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "import/no-anonymous-default-export": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: {
      brinn: brinnLocal,
    },
    rules: {
      "brinn/one-component-per-file": "error",
      "brinn/no-local-types": "error",
      "brinn/logic-in-hook-file": "error",
      "brinn/max-one-hook-call": "error",
      "brinn/constants-in-constants-file": "error",
      "brinn/max-relative-import-depth": "error",
      "brinn/no-default-export": "error",
      "brinn/no-re-export": "error",
      "brinn/no-jsx-comments": "error",
      "brinn/kebab-case-tsx-files": "error",
      "brinn/single-line-imports": "error",
      "brinn/types-in-types-file": "error",
      "brinn/one-export-per-tsx": "error",
      "brinn/contiguous-imports": "error",
      "brinn/one-root-function-in-tsx": "error",
      "brinn/component-arrow-function": "error",
      "brinn/prefixed-line-comments": "error",
      "brinn/native-tailwind-sizes": "error",
      "brinn/no-import-assertions": "error",
      "brinn/no-empty-file": "error",
      "brinn/single-line-function-params": "error",
      "brinn/require-server-only-guard": "error",
      "brinn/no-server-import-in-client": "error",
    },
  },
  {
    files: ["src/lib/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        { group: ["@/features/**", "@/app/**", "@/layouts/**", "@/templates/**"], message: "Shared code cannot depend on a feature or page. Move what you need into src/lib or src/components." },
      ] }],
    },
  },
  {
    files: ["src/lib/**/*.{ts,tsx}"],
    ignores: ["src/lib/toast.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        { group: ["@/features/**", "@/app/**", "@/layouts/**", "@/templates/**", "@/components/**"], message: "src/lib is the lowest layer. It cannot depend on components, features or pages." },
      ] }],
    },
  },
  {
    files: ["src/features/**/*.{ts,tsx}"],
    ignores: ["src/features/**/*.test.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [
        { group: ["@/app/**"], message: "Features cannot depend on routes." },
      ] }],
    },
  },
  {
    files: ["src/features/**/*.{ts,tsx}", "src/layouts/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/**", "src/**/*.test.ts"],
    rules: { "brinn/design-tokens": "error" },
  },
  ...Object.entries(DESIGN_DEBT).map(([file, allowed]) => ({ files: [file], rules: { "brinn/design-tokens": ["error", { allowed }] } })),
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/**/*.test.ts", "src/**/*.constants.ts"],
    rules: { "max-lines": ["error", { max: 400 }] },
  },
  ...Object.entries(LARGE_FILE_LIMITS).map(([file, max]) => ({ files: [file], rules: { "max-lines": ["error", { max }] } })),
  planWords,
]);

export default eslintConfig;
