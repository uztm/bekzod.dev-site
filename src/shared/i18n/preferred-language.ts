import { DEFAULT_LANGUAGE, isLanguage, type Language } from './language'

const STORAGE_KEY = 'lang'

function readSaved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage can be blocked by the browser.
    return null
  }
}

/** A link such as ?lang=en wins over the visitor's earlier choice. */
export function readPreferredLanguage(): Language {
  const asked = new URLSearchParams(location.search).get('lang')
  return [asked, readSaved()].find(isLanguage) ?? DEFAULT_LANGUAGE
}

export function savePreferredLanguage(language: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // The choice still applies to this visit.
  }
}
