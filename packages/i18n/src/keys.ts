/**
 * Canonical translation key constants.
 * User-facing copy lives in locales/*.ts — change messages there only.
 */
export const I18nKeys = {
  errors: {
    auth: {
      unauthenticated: 'errors.auth.unauthenticated',
      forbidden: 'errors.auth.forbidden',
      mentorRequired: 'errors.auth.mentorRequired',
      superadminRequired: 'errors.auth.superadminRequired',
    },
    generic: {
      internal: 'errors.generic.internal',
      notFound: 'errors.generic.notFound',
      badRequest: 'errors.generic.badRequest',
      validation: 'errors.generic.validation',
      rateLimited: 'errors.generic.rateLimited',
      unavailable: 'errors.generic.unavailable',
      network: 'errors.generic.network',
      payloadTooLarge: 'errors.generic.payloadTooLarge',
    },
    payment: {
      failed: 'errors.payment.failed',
      notFound: 'errors.payment.notFound',
      cancelled: 'errors.payment.cancelled',
      successSeries: 'errors.payment.successSeries',
      successBootcamp: 'errors.payment.successBootcamp',
    },
    commerce: {
      productNotFound: 'errors.commerce.productNotFound',
      productNotPurchasable: 'errors.commerce.productNotPurchasable',
    },
    studio: {
      recordingNotFound: 'errors.studio.recordingNotFound',
      seriesNotFound: 'errors.studio.seriesNotFound',
      loadFailed: 'errors.studio.loadFailed',
    },
    live: {
      mediaUnavailable: 'errors.live.mediaUnavailable',
      permissionDenied: 'errors.live.permissionDenied',
      deviceNotFound: 'errors.live.deviceNotFound',
    },
    search: {
      failed: 'errors.search.failed',
    },
  },
  shell: {
    search: {
      empty: 'shell.search.empty',
      loading: 'shell.search.loading',
    },
    remote: {
      studio: {
        loading: 'shell.remote.studio.loading',
        error: 'shell.remote.studio.error',
      },
      admin: {
        loading: 'shell.remote.admin.loading',
        error: 'shell.remote.admin.error',
      },
    },
    explore: {
      popularSeries: 'shell.explore.popularSeries',
    },
    live: {
      endSession: 'shell.live.endSession',
      sessionEnded: 'shell.live.sessionEnded',
      recordingReady: 'shell.live.recordingReady',
    },
  },
} as const

export const DEFAULT_ERROR_I18N_KEY = I18nKeys.errors.generic.internal

export const statusToErrorI18nKey = (status: number): string => {
  if (status === 401) return I18nKeys.errors.auth.unauthenticated
  if (status === 403) return I18nKeys.errors.auth.forbidden
  if (status === 404) return I18nKeys.errors.generic.notFound
  if (status === 429) return I18nKeys.errors.generic.rateLimited
  if (status === 413) return I18nKeys.errors.generic.payloadTooLarge
  if (status >= 500) return I18nKeys.errors.generic.unavailable
  if (status >= 400) return I18nKeys.errors.generic.badRequest
  return I18nKeys.errors.generic.internal
}