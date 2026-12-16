export const LANGUAGES = ['uz', 'ru', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'ru'

/** The same copy in every language. A missing translation does not compile. */
export type Dictionary<Copy> = Readonly<Record<Language, Copy>>

export const LANGUAGE_NAMES: Dictionary<string> = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' }

export const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.some((language) => language === value)
