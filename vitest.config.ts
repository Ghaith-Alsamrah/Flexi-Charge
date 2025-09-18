import { defineConfig } from 'vitest/config'
import path from 'node:path'

export default defineConfig({
  root: path.resolve(__dirname, 'App'),
  test: {
    include: [
      path.resolve(__dirname, 'tests/**/*.spec.ts')
    ],
    environment: 'jsdom',
    globals: true,
  },
})