import federation from '@originjs/vite-plugin-federation'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'
import { federationShared } from './src/remotes/federationShared'

const workspaceRoot = path.resolve(__dirname, '../..')

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'admin',
      filename: 'remoteEntry.js',
      exposes: {
        './AdminApp': './src/bootstrap.tsx',
      },
      shared: federationShared,
    }),
  ],
  resolve: {
    alias: {
      '@admin': path.resolve(__dirname, './src'),
      '@codejam/fp': path.resolve(workspaceRoot, 'packages/fp/src/index.ts'),
      '@codejam/graphql': path.resolve(workspaceRoot, 'packages/graphql/src/index.ts'),
      '@codejam/graphql/generated': path.resolve(
        workspaceRoot,
        'packages/graphql/src/generated/types.ts',
      ),
      '@codejam/i18n': path.resolve(workspaceRoot, 'packages/i18n/src/index.ts'),
      '@codejam/i18n/keys': path.resolve(workspaceRoot, 'packages/i18n/src/keys.ts'),
      '@codejam/icons': path.resolve(workspaceRoot, 'packages/icons/src/index.ts'),
      '@codejam/observability': path.resolve(
        workspaceRoot,
        'packages/observability/src/index.ts',
      ),
      '@codejam/tokens': path.resolve(workspaceRoot, 'packages/tokens/src/index.ts'),
      '@codejam/ui': path.resolve(workspaceRoot, 'packages/ui/src/index.ts'),
    },
  },
  server: {
    port: 5003,
    strictPort: true,
    cors: true,
    fs: { allow: [workspaceRoot] },
  },
  preview: {
    port: 5003,
    strictPort: true,
    cors: true,
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})