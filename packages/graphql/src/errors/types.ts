export type ApiErrorCode =
  | 'UNAUTHENTICATED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'BAD_REQUEST'
  | 'VALIDATION_FAILED'
  | 'RATE_LIMITED'
  | 'SERVICE_UNAVAILABLE'
  | 'PAYMENT_FAILED'
  | 'PAYMENT_NOT_FOUND'
  | 'PRODUCT_NOT_FOUND'
  | 'PRODUCT_NOT_PURCHASABLE'
  | 'INTERNAL_ERROR'

export type ParsedApiError = {
  readonly code: ApiErrorCode
  readonly i18nKey: string
  readonly httpStatus: number
  readonly message: string
}