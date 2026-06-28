import type { TranslationParams } from './locales/types'

export const interpolate = (
  template: string,
  params?: TranslationParams,
): string => {
  if (!params) {
    return template
  }

  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = params[key]
    return value === undefined ? `{${key}}` : String(value)
  })
}