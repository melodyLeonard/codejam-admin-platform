import { onError } from '@apollo/client/link/error'
import { captureApiIssue, captureGraphqlIssue } from './capture'

export const createObservabilityApolloLink = () =>
  onError(({ graphQLErrors, networkError, operation }) => {
    const operationName = operation.operationName

    if (graphQLErrors) {
      for (const error of graphQLErrors) {
        captureGraphqlIssue(error, operationName)
      }
    }

    if (networkError) {
      captureApiIssue(networkError, {
        operationName,
        surface: 'graphql-network',
      })
    }
  })