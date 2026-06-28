import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

const root = path.resolve(import.meta.dirname)

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: [path.join(root, 'test/setup.ts')],
    include: [
      'packages/**/*.{test,spec}.{ts,tsx}',
      'apps/**/*.{test,spec}.{ts,tsx}',
    ],
  },
  resolve: {
    alias: {
      '@codejam/data': path.join(root, 'packages/data/src/index.ts'),
      '@codejam/data/explore': path.join(
        root,
        'packages/data/src/explore/index.ts',
      ),
      '@codejam/fp': path.join(root, 'packages/fp/src/index.ts'),
      '@codejam/graphql': path.join(root, 'packages/graphql/src/index.ts'),
      '@codejam/graphql/generated': path.join(
        root,
        'packages/graphql/src/generated/types.ts',
      ),
      '@codejam/i18n/keys': path.join(root, 'packages/i18n/src/keys.ts'),
      '@codejam/i18n': path.join(root, 'packages/i18n/src/index.ts'),
      '@codejam/icons': path.join(root, 'packages/icons/src/index.ts'),
      '@codejam/tokens': path.join(root, 'packages/tokens/src/index.ts'),
      '@codejam/ui': path.join(root, 'packages/ui/src/index.ts'),
      '@codejam/observability': path.join(
        root,
        'packages/observability/src/index.ts',
      ),
    },
  },
})