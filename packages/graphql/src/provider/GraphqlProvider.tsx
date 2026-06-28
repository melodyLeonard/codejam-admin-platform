import { ApolloProvider } from '@apollo/client/react'
import type { ReactNode } from 'react'
import { createGraphqlClient } from '../client/createClient'

type GraphqlProviderProps = {
  readonly children: ReactNode
}

const client = createGraphqlClient()

export const GraphqlProvider = ({ children }: GraphqlProviderProps) => (
  <ApolloProvider client={client}>{children}</ApolloProvider>
)