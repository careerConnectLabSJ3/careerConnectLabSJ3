export default {
  testEnvironment: 'node',
  transform: {},
  restoreMocks: true,
  coverageReporters: ['text', 'lcov'],
  collectCoverageFrom: ['src/server/**/*.js', '!src/server/test/**'],
  testMatch: [
    '<rootDir>/src/server/test/**/*.test.js',
    '<rootDir>/src/client/tests/**/*.unit.test.js'
  ],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};