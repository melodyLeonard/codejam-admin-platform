import type { TranslationTree } from './locales/types'

export const flattenLocale = (
  tree: TranslationTree,
  prefix = '',
): Readonly<Record<string, string>> => {
  const out: Record<string, string> = {}

  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      out[path] = value
      continue
    }
    Object.assign(out, flattenLocale(value, path))
  }

  return out
}