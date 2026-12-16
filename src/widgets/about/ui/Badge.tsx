import { Portrait } from '@/shared/ui/portrait'
import type { BadgeCopy } from '../i18n/copy'
import styles from './Badge.module.css'

/** A name badge hanging on a strap. It swings when the pointer is over it. */
export function Badge({ copy }: { copy: BadgeCopy }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.swing}>
        <div className={styles.strap} />
        <svg className={styles.clip} viewBox="0 0 80 96" aria-hidden="true">
          <path d="M12 6h56v10c0 14-12 22-28 22S12 30 12 16z" fill="none" stroke="#C9C5C0" strokeWidth="7" />
          <rect x="29" y="34" width="22" height="16" rx="5" fill="#A7A29C" />
          <path
            d="M40 50v22c0 9 12 9 12 0v-8"
            fill="none"
            stroke="#C9C5C0"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
        <div className={styles.badge}>
          <span className={styles.slot} />
          <div className={styles.photo}>
            <Portrait alt={copy.alt} loading="lazy" />
          </div>
          <p className={styles.name}>{copy.name}</p>
          <p className={styles.role}>{copy.role}</p>
          <p className={styles.foot}>
            <span>bekzod.dev</span>
            <span>{copy.place}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
