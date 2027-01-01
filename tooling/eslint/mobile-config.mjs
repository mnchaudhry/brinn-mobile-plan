import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';
import componentArrowFunction from './rules/mobile/component-arrow-function.mjs';
import constantsInConstantsFile from './rules/mobile/constants-in-constants-file.mjs';
import contiguousImports from './rules/mobile/contiguous-imports.mjs';
import kebabCaseTsxFiles from './rules/mobile/kebab-case-tsx-files.mjs';
import logicInHookFile from './rules/mobile/logic-in-hook-file.mjs';
import maxOneHookCall from './rules/mobile/max-one-hook-call.mjs';
import maxRelativeImportDepth from './rules/mobile/max-relative-import-depth.mjs';
import noDefaultExport from './rules/mobile/no-default-export.mjs';
import noEmptyFile from './rules/mobile/no-empty-file.mjs';
import noImportAssertions from './rules/mobile/no-import-assertions.mjs';
import noJsxComments from './rules/mobile/no-jsx-comments.mjs';
import noLocalTypes from './rules/mobile/no-local-types.mjs';
import noRawColors from './rules/mobile/no-raw-colors.mjs';
import noReExport from './rules/mobile/no-re-export.mjs';
import oneComponentPerFile from './rules/mobile/one-component-per-file.mjs';
import oneExportPerTsx from './rules/mobile/one-export-per-tsx.mjs';
import oneRootFunctionInTsx from './rules/mobile/one-root-function-in-tsx.mjs';
import prefixedLineComments from './rules/mobile/prefixed-line-comments.mjs';
import singleLineFunctionParams from './rules/mobile/single-line-function-params.mjs';
import singleLineImports from './rules/mobile/single-line-imports.mjs';

const brinn = {
  rules: {
    'component-arrow-function': componentArrowFunction,
    'constants-in-constants-file': constantsInConstantsFile,
    'contiguous-imports': contiguousImports,
    'kebab-case-tsx-files': kebabCaseTsxFiles,
    'logic-in-hook-file': logicInHookFile,
    'max-one-hook-call': maxOneHookCall,
    'max-relative-import-depth': maxRelativeImportDepth,
    'no-default-export': noDefaultExport,
    'no-empty-file': noEmptyFile,
    'no-import-assertions': noImportAssertions,
    'no-jsx-comments': noJsxComments,
    'no-local-types': noLocalTypes,
    'no-raw-colors': noRawColors,
    'no-re-export': noReExport,
    'one-component-per-file': oneComponentPerFile,
    'one-export-per-tsx': oneExportPerTsx,
    'one-root-function-in-tsx': oneRootFunctionInTsx,
    'prefixed-line-comments': prefixedLineComments,
    'single-line-function-params': singleLineFunctionParams,
    'single-line-imports': singleLineImports,
  },
};

const brinnRules = Object.fromEntries(Object.keys(brinn.rules).map((name) => [`brinn/${name}`, 'error']));

const bannedSyntax = [
  { selector: 'TSAsExpression', message: 'No `as`. Narrow, model or refactor instead.' },
  { selector: 'TSNonNullExpression', message: 'No `!`. Narrow instead.' },
  { selector: 'TSEnumDeclaration', message: 'No enums. Use a union of string literals.' },
  { selector: 'FunctionDeclaration', message: 'Use an arrow function.' },
  { selector: 'FunctionExpression', message: 'Use an arrow function.' },
  { selector: 'ExportAllDeclaration', message: 'No barrels.' },
];

const clockSyntax = [
  { selector: "NewExpression[callee.name='Date'][arguments.length=0]", message: 'Read the time from the injected clock.' },
  { selector: "CallExpression[callee.object.name='Date'][callee.property.name='now']", message: 'Read the time from the injected clock.' },
];

export const createMobileConfig = ({ files }) =>
  tseslint.config(
    { ignores: ['**/node_modules/**', '**/.expo/**', '**/dist/**', '**/coverage/**', '**/*.js', '**/*.mjs', '**/*.d.ts'] },
    ...tseslint.configs.recommended,
    {
      files,
      plugins: { brinn, 'react-hooks': reactHooks },
      rules: {
        ...brinnRules,
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'error',
        '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/no-unused-vars': 'error',
        'max-len': ['error', { code: 200, ignoreStrings: true, ignoreTemplateLiterals: true }],
        'max-lines': ['error', { max: 400 }],
        'no-console': 'error',
        'no-restricted-syntax': ['error', ...bannedSyntax, ...clockSyntax],
      },
    },
    {
      files: ['**/*.test.ts', '**/*.test.tsx', '**/*.setup.ts', '**/vitest.config.ts'],
      rules: { 'brinn/no-raw-colors': 'off', 'brinn/no-default-export': 'off', 'brinn/no-local-types': 'off', 'brinn/constants-in-constants-file': 'off', 'brinn/max-one-hook-call': 'off' },
    },
  );

export const banClockExemption = { 'no-restricted-syntax': ['error', ...bannedSyntax] };
