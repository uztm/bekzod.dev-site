import { RequestForm } from '@/features/send-request'
import { CONTACT, SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { useCopied } from '@/shared/lib/use-copied'
import { Button } from '@/shared/ui/button'
import { SectionTitle } from '@/shared/ui/section-title'
import { contactCopy } from '../i18n/copy'
import styles from './Contact.module.css'

export function Contact() {
  const copy = useCopy(contactCopy)
  const clipboard = useCopied()

  return (
    <footer className={styles.contact} id={SECTION_ID.contact}>
      <div className={styles.intro}>
        <SectionTitle>{copy.title}</SectionTitle>
        <p>{copy.text}</p>
        <a className={styles.phone} href={CONTACT.phoneHref}>
          {CONTACT.phone}
        </a>
        <a className={styles.email} href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <Button onClick={() => void clipboard.copy(CONTACT.email)}>
          <span aria-live="polite">{clipboard.copied ? copy.copied : copy.copy}</span>
        </Button>
      </div>
      <RequestForm />
    </footer>
  )
}
