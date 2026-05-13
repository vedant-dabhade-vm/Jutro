"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getConfigInitialOptions = void 0;
const getConfigInitialOptions = modules => ({
  roots: ['<rootDir>/src'],
  collectCoverageFrom: ['src/**/*.{js,jsx,ts,tsx}', '!src/**/*.d.ts'],
  setupFiles: [require.resolve('core-js/es/array'), require.resolve('jest-canvas-mock'), require.resolve('../scripts/defaultSetupTests.js'), require.resolve('dotenv/config')],
  setupFilesAfterEnv: [require.resolve('@testing-library/jest-dom'), require.resolve('jest-extended/all'), require.resolve('jest-axe/extend-expect'), require.resolve('../scripts/jest.setup')],
  testMatch: ['<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}', '<rootDir>/src/**/*.{spec,test}.{js,jsx,ts,tsx}'],
  testEnvironment: require.resolve('jest-environment-jsdom'),
  testRunner: require.resolve('jest-circus/runner'),
  testResultsProcessor: require.resolve('jest-teamcity-reporter'),
  transform: {
    '^.+\\.(j|t)sx?$': require.resolve('../scripts/babelTransform'),
    '^.+\\.json5$': require.resolve('json5-jest'),
    '^(?!.*\\.(js|jsx|mjs|cjs|ts|tsx|css|json)$)': require.resolve('../scripts/fileTransform')
  },
  transformIgnorePatterns: ['node_modules/(?!(@jutro))'],
  modulePaths: modules.additionalModulePaths || [],
  moduleNameMapper: {
    '^react-native$': 'react-native-web',
    '^.+\\.(css|sass|scss)$': require.resolve('identity-obj-proxy'),
    ...(modules.jestAliases || {})
  },
  moduleFileExtensions: ['web.js', 'js', 'web.ts', 'ts', 'web.tsx', 'tsx', 'json', 'web.jsx', 'jsx', 'node'],
  watchPlugins: [require.resolve('jest-watch-typeahead/filename'), require.resolve('jest-watch-typeahead/testname')],
  resetMocks: true,
  rootDir: process.cwd(),
  globals: {
    '__PROD__': false,
    '__DEV__': false,
    '__TEST__': true
  }
});
exports.getConfigInitialOptions = getConfigInitialOptions;