/// <reference types="vitest" />
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["**/*.{test,spec}.{ts,tsx,js,jsx}"],
    exclude: [
      "node_modules",
      "dist",
      "App/**/*", 
    ],
    environment: 'node', 
    globals: true, 
  },
});
