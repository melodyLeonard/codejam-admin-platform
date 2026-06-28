import { createTranslator } from '@codejam/i18n'
import { I18nKeys } from '@codejam/i18n/keys'
import { describe, expect, it } from 'vitest'
import { formatGraphqlError } from './formatGraphqlError'

const translate = createTranslator('en')

describe('formatGraphqlError', () => {
  it('returns translated copy for known i18n keys', () => {
    const message = formatGraphqlError(
      {
        graphQLErrors: [
          {
            message: 'Authentication required',
            extensions: {
              code: 'UNAUTHENTICATED',
              i18nKey: I18nKeys.errors.auth.unauthenticated,
            },
          },
        ],
      },
      translate,
    )

    expect(message).toBe(translate(I18nKeys.errors.auth.unauthenticated))
  })

  it('falls back to a generic internal message', () => {
    const message = formatGraphqlError(
      { graphQLErrors: [{ message: 'database exploded' }] },
      translate,
    )

    expect(message).toBe(translate(I18nKeys.errors.generic.internal))
  })
})