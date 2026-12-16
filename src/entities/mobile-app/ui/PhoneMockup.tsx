import { classNames } from '@/shared/lib/class-names'
import phone from './images/phone.webp'
import styles from './PhoneMockup.module.css'

interface PhoneMockupProps {
  readonly screen: string
  readonly alt: string
  readonly className?: string | undefined
}

/** A real screenshot behind a drawn phone, whose glass is transparent. */
export function PhoneMockup({ screen, alt, className }: PhoneMockupProps) {
  return (
    <div className={classNames(styles.phone, className)}>
      <img className={styles.screen} src={screen} alt={alt} width="560" height="1200" />
      <img className={styles.body} src={phone} alt="" width="975" height="1428" />
    </div>
  )
}
