export type LocaleCode = 'en' | 'ig' | 'ha' | 'yo'

export type TranslationTree = {
  readonly [key: string]: string | TranslationTree
}

export type TranslationParams = Readonly<Record<string, string | number>>