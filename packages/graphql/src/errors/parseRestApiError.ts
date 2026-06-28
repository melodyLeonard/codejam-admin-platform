import {
  DEFAULT_ERROR_I18N_KEY,
  statusToErrorI18nKey,
} from '@codejam/i18n/keys'
import type { ParsedApiError } from './types'

type RestErrorBody = {
  readonly error?: {
    readonly code?: string
    readonly i18nKey?: string
    readonly message?: string
  }
}

const DEFAULT_ERROR: ParsedApiError = {
  code: 'INTERNAL_ERROR',
  i18nKey: DEFAULT_ERROR_I18N_KEY,
  httpStatus: 500,
  message: 'Something went wrong',
}

export const parseRestApiErrorBody = (
  body: unknown,
  status = 500,
): ParsedApiError => {
  const payload = body as RestErrorBody
  if (payload.error?.code && payload.error.i18nKey) {
    return {
      code: payload.error.code as ParsedApiError['code'],
      i18nKey: payload.error.i18nKey,
      httpStatus: status,
      message: payload.error.message,
    }
  }
  return {
    ...DEFAULT_ERROR,
    i18nKey: statusToErrorI18nKey(status),
    httpStatus: status,
  }
}

export const parseRestApiError = async (
  response: Response,
): Promise<ParsedApiError> => {
  try {
    const body = await response.json()
    return parseRestApiErrorBody(body, response.status)
  } catch {
    return {
      ...DEFAULT_ERROR,
      i18nKey: statusToErrorI18nKey(response.status),
      httpStatus: response.status,
    }
  }
}