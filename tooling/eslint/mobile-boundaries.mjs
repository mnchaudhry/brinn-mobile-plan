const layer = (folder, banned, message) => ({
  files: [`apps/mobile/src/${folder}/**/*.{ts,tsx}`],
  ignores: ['**/*.test.ts', '**/*.test.tsx'],
  rules: { 'no-restricted-imports': ['error', { patterns: [{ group: banned.map((name) => `@/${name}/**`), message }] }] },
});

export const mobileBoundaries = [
  layer('modules', ['data', 'layouts'], 'Screens read through query hooks and write through actions. They never import a repository, a fixture or a layout.'),
  layer('layouts', ['data'], 'Layouts read through hooks.'),
  layer('components', ['modules', 'layouts', 'data'], 'Shared components cannot depend on a screen, a layout or the data layer.'),
  layer('hooks', ['modules', 'layouts', 'components', 'data'], 'Hooks cannot depend on UI or on the data layer.'),
  layer('stores', ['modules', 'layouts', 'components', 'data', 'hooks', 'providers'], 'Stores cannot depend on UI, hooks or the data layer.'),
  layer('providers', ['modules', 'layouts', 'components'], 'Providers cannot depend on UI.'),
  layer('data', ['modules', 'layouts', 'components', 'hooks', 'stores', 'providers'], 'The data layer depends only on lib and packages.'),
  layer('lib', ['modules', 'layouts', 'components', 'hooks', 'stores', 'providers', 'data'], 'lib is the lowest layer.'),
  layer('theme', ['modules', 'layouts', 'components', 'hooks', 'data', 'lib'], 'The theme depends only on its provider and packages.'),
  {
    files: ['packages/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: [{ group: ['@/**', '@brinn/mobile/**', 'react', 'react-native'], message: 'Packages never import from apps, React or React Native.' }] }] },
  },
];
