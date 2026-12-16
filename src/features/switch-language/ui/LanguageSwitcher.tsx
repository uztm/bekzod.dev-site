import { LANGUAGE_NAMES, LANGUAGES, useCopy, useLanguage } from '@/shared/i18n'
import { switcherLabel } from './copy'
import styles from './LanguageSwitcher.module.css'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const label = useCopy(switcherLabel)

  return (
    <div className={styles.langs} role="group" aria-label={label}>
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          title={LANGUAGE_NAMES[option]}
          aria-label={LANGUAGE_NAMES[option]}
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
