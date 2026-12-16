import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { classNames } from '@/shared/lib/class-names'
import { ButtonLink } from '@/shared/ui/button'
import { Portrait } from '@/shared/ui/portrait'
import braceLeft from './images/brace-left.webp'
import braceRight from './images/brace-right.webp'
import { heroCopy } from '../i18n/copy'
import styles from './Hero.module.css'
import { PillIcon } from './PillIcon'

const PILLS = [
  { id: 'bank', section: SECTION_ID.work, className: styles.pillBank },
  { id: 'mobile', section: SECTION_ID.apps, className: styles.pillMobile },
  { id: 'gov', section: SECTION_ID.work, className: styles.pillGov },
  { id: 'mentor', section: SECTION_ID.about, className: styles.pillMentor },
] as const

export function Hero() {
  const copy = useCopy(heroCopy)

  return (
    <section className={styles.hero} id={SECTION_ID.top}>
      <div className={styles.copy}>
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
        <div className={styles.actions}>
          <ButtonLink href={`#${SECTION_ID.contact}`}>{copy.primary}</ButtonLink>
          <ButtonLink variant="white" href={`#${SECTION_ID.work}`}>
            {copy.secondary}
          </ButtonLink>
        </div>
      </div>
      <div className={styles.stage}>
        <img
          className={classNames(styles.brace, styles.braceLeft)}
          src={braceLeft}
          alt=""
          width="364"
          height="892"
        />
        <img
          className={classNames(styles.brace, styles.braceRight)}
          src={braceRight}
          alt=""
          width="364"
          height="892"
        />
        <Portrait className={styles.portrait} alt={copy.portraitAlt} fetchPriority="high" />
        {PILLS.map(({ id, section, className }) => (
          <a key={id} className={classNames(styles.pill, className)} href={`#${section}`}>
            <span className={styles.pillIcon}>
              <PillIcon id={id} />
            </span>
            {copy.pills[id]}
          </a>
        ))}
      </div>
    </section>
  )
}
