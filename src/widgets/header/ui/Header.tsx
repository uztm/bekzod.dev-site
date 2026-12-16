import { LanguageSwitcher } from '@/features/switch-language'
import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { ButtonLink } from '@/shared/ui/button'
import { headerCopy } from '../i18n/copy'
import styles from './Header.module.css'

export function Header() {
  const copy = useCopy(headerCopy)

  return (
    <header className={styles.header}>
      <a className={styles.logo} href={`#${SECTION_ID.top}`} aria-label="bekzod.dev">
        <img src="/favicon.svg" alt="" width="34" height="34" />
        <span>bekzod.dev</span>
      </a>
      <nav className={styles.nav}>
        <a href={`#${SECTION_ID.work}`}>{copy.work}</a>
        <a href={`#${SECTION_ID.apps}`}>{copy.apps}</a>
        <a href={`#${SECTION_ID.about}`}>{copy.about}</a>
      </nav>
      <LanguageSwitcher />
      <ButtonLink className={styles.cta} href={`#${SECTION_ID.contact}`}>
        {copy.contact}
      </ButtonLink>
    </header>
  )
}
