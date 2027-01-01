module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1', '^react-native-reanimated/mock$': '<rootDir>/jest.reanimated-mock.js' },
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
  testTimeout: 20000,
};
