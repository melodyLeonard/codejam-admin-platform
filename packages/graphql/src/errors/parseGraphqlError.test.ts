import { I18nKeys } from '@codejam/i18n/keys'
import { describe, expect, it } from 'vitest'
import { parseGraphqlError, parseGraphqlErrorEntry } from './parseGraphqlError'

describe('parseGraphqlErrorEntry', () => {
  it('parses structured GraphQL extensions', () => {
    const parsed = parseGraphqlErrorEntry({
      message: 'Authentication required',
      extensions: {
        code: 'UNAUTHENTICATED',
        i18nKey: I18nKeys.errors.auth.unauthenticated,
        httpStatus: 401,
      },
    })

    expect(parsed).toEqual({
      code: 'UNAUTHENTICATED',
      i18nKey: I18nKeys.errors.auth.unauthenticated,
      httpStatus: 401,
      message: 'Authentication required',
    })
  })

  it('masks unknown extensions as internal errors', () => {
    const parsed = parseGraphqlErrorEntry({
      message: 'database connection failed',
    })

    expect(parsed.code).toBe('INTERNAL_ERROR')
    expect(parsed.i18nKey).toBe(I18nKeys.errors.generic.internal)
  })
})

describe('parseGraphqlError', () => {
  it('reads the first Apollo graphQLError', () => {
    const parsed = parseGraphqlError({
      graphQLErrors: [
        {
          message: 'Administrator access required',
          extensions: {
            code: 'FORBIDDEN',
            i18nKey: I18nKeys.errors.auth.superadminRequired,
            httpStatus: 403,
          },
        },
      ],
    })

    expect(parsed.i18nKey).toBe(I18nKeys.errors.auth.superadminRequired)
  })

  it('maps network errors to a network i18n key', () => {
    const parsed = parseGraphqlError({
      networkError: new Error('fetch failed'),
    })

    expect(parsed).toMatchObject({
      code: 'SERVICE_UNAVAILABLE',
      i18nKey: I18nKeys.errors.generic.network,
    })
  })
})