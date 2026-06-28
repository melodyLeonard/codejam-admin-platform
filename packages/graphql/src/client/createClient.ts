import { ApolloClient, HttpLink, InMemoryCache, from } from '@apollo/client'
import { createObservabilityApolloLink } from '@codejam/observability'

const resolveUri = (): string =>
  import.meta.env.VITE_GRAPHQL_URI ?? 'http://localhost:4000/graphql'

const createHttpLink = (): HttpLink =>
  new HttpLink({ uri: resolveUri(), credentials: 'include' })

const createCache = (): InMemoryCache => new InMemoryCache()

export const createGraphqlClient = (): ApolloClient =>
  new ApolloClient({
    link: from([createObservabilityApolloLink(), createHttpLink()]),
    cache: createCache(),
    defaultOptions: {
      watchQuery: {
        errorPolicy: 'all',
      },
      query: {
        errorPolicy: 'all',
      },
      mutate: {
        errorPolicy: 'none',
      },
    },
  })