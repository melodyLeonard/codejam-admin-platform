import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: 'packages/graphql/schema.graphql',
  documents: ['apps/**/src/**/*.{ts,tsx}', 'packages/graphql/src/**/*.{ts,tsx}'],
  generates: {
    'packages/graphql/src/generated/types.ts': {
      plugins: ['typescript', 'typescript-operations', 'typescript-react-apollo'],
      config: {
        withHooks: true,
        apolloReactHooksImportFrom: '@apollo/client/react',
        apolloReactCommonImportFrom: '@apollo/client/react',
        avoidOptionals: true,
        immutableTypes: true,
        skipTypename: false,
        preResolveTypes: true,
      },
    },
  },
  hooks: {
    afterAllFileWrite: ['eslint --fix'],
  },
}

export default config