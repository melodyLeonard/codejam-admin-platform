import { ApolloClient } from '@apollo/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

describe('createGraphqlClient', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('creates an Apollo client with the default graphql uri', async () => {
    vi.unstubAllEnvs()
    const { createGraphqlClient } = await import('./createClient')
    const client = createGraphqlClient()
    expect(client).toBeInstanceOf(ApolloClient)
  })

  it('creates an Apollo client when VITE_GRAPHQL_URI is provided', async () => {
    vi.stubEnv('VITE_GRAPHQL_URI', 'https://api.example.com/graphql')
    const { createGraphqlClient } = await import('./createClient')
    const client = createGraphqlClient()
    expect(client).toBeInstanceOf(ApolloClient)
  })
})