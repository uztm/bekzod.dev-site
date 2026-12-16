import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Language } from './language'
import { LanguageContext } from './language-context'
import { readPreferredLanguage, savePreferredLanguage } from './preferred-language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrent] = useState(readPreferredLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    setCurrent(next)
    savePreferredLanguage(next)
  }, [])

  const state = useMemo(() => ({ language, setLanguage }), [language, setLanguage])
  return <LanguageContext value={state}>{children}</LanguageContext>
}
