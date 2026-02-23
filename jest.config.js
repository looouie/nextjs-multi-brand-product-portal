/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleNameMapper: {
    "^@repo/(.*)$": "<rootDir>/packages/$1/src",
  },

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: "<rootDir>/packages/ui/tsconfig.json",
      },
    ],
  },

  testMatch: ["**/*.test.(ts|tsx)"],
};

module.exports = config;
