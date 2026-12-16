import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { SectionTitle } from '@/shared/ui/section-title'
import { aboutCopy } from '../i18n/copy'
import styles from './About.module.css'
import { Badge } from './Badge'

const STACK = [
  'React',
  'TypeScript',
  'React Native',
  'Expo',
  'TanStack Query',
  'Zustand',
  'Tailwind',
  'Vue',
  'Angular',
  'RxJS',
] as const

export function About() {
  const copy = useCopy(aboutCopy)

  return (
    <section className={styles.about} id={SECTION_ID.about}>
      <Badge copy={copy.badge} />
      <div className={styles.body}>
        <SectionTitle>{copy.title}</SectionTitle>
        <p className={styles.text}>{copy.text}</p>
        <div className={styles.teach}>
          <strong>{copy.teaching.figure}</strong>
          <p>{copy.teaching.text}</p>
        </div>
        <h3>{copy.stackTitle}</h3>
        <ul className={styles.stack}>
          {STACK.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <dl className={styles.facts}>
          <div>
            <dt>{copy.languagesTitle}</dt>
            <dd>{copy.languages}</dd>
          </div>
          <div>
            <dt>{copy.educationTitle}</dt>
            <dd>{copy.education}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
