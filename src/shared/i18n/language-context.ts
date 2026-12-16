import { createContext, use } from 'react'
import type { Dictionary, Language } from './language'

interface LanguageState {
  readonly language: Language
  readonly setLanguage: (next: Language) => void
}

export const LanguageContext = createContext<LanguageState | null>(null)

export function useLanguage(): LanguageState {
  const state = use(LanguageContext)
  if (!state) throw new Error('useLanguage needs a LanguageProvider above it')
  return state
}

/** Picks the visitor's language out of a slice's own dictionary. */
export function useCopy<Copy>(dictionary: Dictionary<Copy>): Copy {
  return dictionary[useLanguage().language]
}
