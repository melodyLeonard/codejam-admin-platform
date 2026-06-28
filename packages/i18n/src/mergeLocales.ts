import type { TranslationTree } from './locales/types'

export const mergeLocales = (
  base: TranslationTree,
  override: TranslationTree,
): TranslationTree => {
  const merged: TranslationTree = { ...base }

  for (const [key, value] of Object.entries(override)) {
    const baseValue = merged[key]
    if (
      typeof value === 'object' &&
      value !== null &&
      typeof baseValue === 'object' &&
      baseValue !== null
    ) {
      merged[key] = mergeLocales(baseValue, value)
      continue
    }
    merged[key] = value
  }

  return merged
}