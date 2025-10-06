import type { Config } from "jest";

const config: Config = {
  rootDir: ".",
  testEnvironment: "jsdom",
  testMatch: ["<rootDir>/Unit-test/**/*.(test|spec).(ts|tsx)"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  setupFilesAfterEnv: ["<rootDir>/setupTest.ts"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(png|jpg|jpeg|gif|svg)$": "jest-transform-stub",
  },
  // IMPORTANT: one transformer only; remove babel-jest here
  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        // Force CJS output for Jest and turn off verbatimModuleSyntax for tests
        isolatedModules: true,
        useESM: false,
        tsconfig: {
          // minimal overrides for tests ONLY:
          module: 'commonjs',
          moduleResolution: 'node',
          jsx: 'react-jsx',
          verbatimModuleSyntax: false,
          target: 'esnext',
          lib: ['dom', 'esnext'],
          esModuleInterop: true,
          skipLibCheck: true
        }
      }
    ],
  },
  testPathIgnorePatterns: ['/node_modules/'],
};

export default config;
