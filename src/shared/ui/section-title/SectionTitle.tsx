import type { ComponentProps } from 'react'
import { classNames } from '@/shared/lib/class-names'
import styles from './SectionTitle.module.css'

export function SectionTitle({ className, children, ...rest }: ComponentProps<'h2'>) {
  return (
    <h2 className={classNames(styles.title, className)} {...rest}>
      {children}
    </h2>
  )
}
