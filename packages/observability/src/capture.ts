import * as Sentry from '@sentry/react'

const REPORTABLE_GRAPHQL_CODES = new Set([
  'INTERNAL_ERROR',
  'SERVICE_UNAVAILABLE',
  'PAYMENT_FAILED',
])

type GraphqlErrorLike = {
  readonly message?: string
  readonly extensions?: {
    readonly code?: string
    readonly i18nKey?: string
    readonly httpStatus?: number
  }
}

export const captureException = (
  error: unknown,
  context?: Readonly<Record<string, unknown>>,
): void => {
  if (!Sentry.isEnabled()) {
    return
  }

  Sentry.withScope((scope) => {
    if (context) {
      for (const [key, value] of Object.entries(context)) {
        scope.setExtra(key, value)
      }
    }
    Sentry.captureException(error)
  })
}

export const captureGraphqlIssue = (
  error: GraphqlErrorLike,
  operationName?: string,
): void => {
  const code = error.extensions?.code
  if (!code || !REPORTABLE_GRAPHQL_CODES.has(code)) {
    return
  }

  captureException(new Error(error.message ?? 'GraphQL error'), {
    surface: 'graphql',
    operationName,
    code,
    i18nKey: error.extensions?.i18nKey,
    httpStatus: error.extensions?.httpStatus,
  })
}

export const captureApiIssue = (
  error: unknown,
  context?: Readonly<Record<string, unknown>>,
): void => {
  const parsed = error as {
    readonly i18nKey?: string
    readonly code?: string
    readonly httpStatus?: number
    readonly message?: string
  }

  if (
    typeof parsed.httpStatus === 'number' &&
    parsed.httpStatus < 500 &&
    parsed.code !== 'INTERNAL_ERROR' &&
    parsed.code !== 'SERVICE_UNAVAILABLE'
  ) {
    return
  }

  captureException(error, {
    surface: 'api',
    ...context,
    code: parsed.code,
    i18nKey: parsed.i18nKey,
    httpStatus: parsed.httpStatus,
  })
}