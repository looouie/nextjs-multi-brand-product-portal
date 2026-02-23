/** @type {import('jest').Config} */
module.exports = {
  displayName: "ui",
  testEnvironment: "jsdom",

  setupFilesAfterEnv: ["<rootDir>/../../jest.setup.ts"],

  moduleNameMapper: {
    "^@repo/(.*)$": "<rootDir>/../$1/src",
  },

  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest",
  },

  testMatch: ["<rootDir>/src/**/*.test.(ts|tsx)"],
};
