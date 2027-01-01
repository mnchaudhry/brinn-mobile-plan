import { banClockExemption, createMobileConfig } from './tooling/eslint/mobile-config.mjs';
import { mobileBoundaries } from './tooling/eslint/mobile-boundaries.mjs';

export default [
  ...createMobileConfig({ files: ['apps/mobile/**/*.{ts,tsx}', 'packages/**/*.ts'] }),
  ...mobileBoundaries,
  { files: ['apps/mobile/app/**/*.tsx'], rules: { 'brinn/no-default-export': 'off', 'brinn/no-re-export': 'off', 'brinn/kebab-case-tsx-files': 'off' } },
  { files: ['apps/mobile/src/components/illustrations/**', 'packages/tokens/**'], rules: { 'brinn/no-raw-colors': 'off' } },
  { files: ['apps/mobile/jest.setup.ts', '**/*.test.ts', '**/*.test.tsx'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  { files: ['apps/mobile/src/lib/clock/**', '**/*.test.ts', '**/*.test.tsx'], rules: banClockExemption },
];
