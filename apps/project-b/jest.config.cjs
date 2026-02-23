const path = require("path");
const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: path.resolve(__dirname),
});

const customJestConfig = {
  displayName: "project-a",
  testEnvironment: "jest-environment-jsdom",

  setupFilesAfterEnv: ["<rootDir>/../../jest.setup.ts"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^@repo/(.*)$": "<rootDir>/../../packages/$1/src",
  },
};

module.exports = createJestConfig(customJestConfig);
