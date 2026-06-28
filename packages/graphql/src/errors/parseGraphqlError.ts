import { DEFAULT_ERROR_I18N_KEY, I18nKeys } from '@codejam/i18n/keys'
import type { ApiErrorCode, ParsedApiError } from './types'

type GraphqlErrorLike = {
  readonly message?: string
  readonly extensions?: {
    readonly code?: string
    readonly i18nKey?: string
    readonly httpStatus?: number
  }
}

const DEFAULT_ERROR: ParsedApiError = {
  code: 'INTERNAL_ERROR',
  i18nKey: DEFAULT_ERROR_I18N_KEY,
  httpStatus: 500,
  message: 'Something went wrong',
}

const asApiErrorCode = (value: string | undefined): ApiErrorCode => {
  const allowed: readonly ApiErrorCode[] = [
    'UNAUTHENTICATED',
    'FORBIDDEN',
    'NOT_FOUND',
    'BAD_REQUEST',
    'VALIDATION_FAILED',
    'RATE_LIMITED',
    'SERVICE_UNAVAILABLE',
    'PAYMENT_FAILED',
    'PAYMENT_NOT_FOUND',
    'PRODUCT_NOT_FOUND',
    'PRODUCT_NOT_PURCHASABLE',
    'INTERNAL_ERROR',
  ]
  if (value && allowed.includes(value as ApiErrorCode)) {
    return value as ApiErrorCode
  }
  return 'INTERNAL_ERROR'
}

export const parseGraphqlErrorEntry = (
  error: GraphqlErrorLike,
): ParsedApiError => {
  const extensions = error.extensions
  if (!extensions?.code || !extensions.i18nKey) {
    return DEFAULT_ERROR
  }
  return {
    code: asApiErrorCode(extensions.code),
    i18nKey: extensions.i18nKey,
    httpStatus:
      typeof extensions.httpStatus === 'number' ? extensions.httpStatus : 500,
    message: error.message ?? DEFAULT_ERROR.message,
  }
}

export const parseGraphqlError = (error: unknown): ParsedApiError => {
  if (!error || typeof error !== 'object') {
    return DEFAULT_ERROR
  }

  const apollo = error as {
    graphQLErrors?: GraphqlErrorLike[]
    networkError?: unknown
    extensions?: GraphqlErrorLike['extensions']
    message?: string
  }
  const graphQLErrors = apollo.graphQLErrors
  if (graphQLErrors && graphQLErrors.length > 0) {
    return parseGraphqlErrorEntry(graphQLErrors[0]!)
  }

  if (apollo.extensions?.code && apollo.extensions.i18nKey) {
    return parseGraphqlErrorEntry(apollo as GraphqlErrorLike)
  }

  if (apollo.networkError) {
    return {
      code: 'SERVICE_UNAVAILABLE',
      i18nKey: I18nKeys.errors.generic.network,
      httpStatus: 503,
      message: 'Network error',
    }
  }

  return DEFAULT_ERROR
}