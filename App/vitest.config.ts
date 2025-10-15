import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/msw/setup.ts'],
    css: false,
    globals: true,
  },
});
