import { HomePage } from '@/pages/home'
import { LanguageProvider } from '@/shared/i18n'

export function App() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  )
}
