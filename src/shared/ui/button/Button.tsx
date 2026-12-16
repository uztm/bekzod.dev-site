import type { ComponentProps } from 'react'
import { classNames } from '@/shared/lib/class-names'
import styles from './Button.module.css'

type Variant = 'ink' | 'white' | 'line'

const look = (variant: Variant, className: string | undefined) =>
  classNames(styles.button, styles[variant], className)

type ButtonProps = ComponentProps<'button'> & { variant?: Variant }

export function Button({ variant = 'ink', type = 'button', className, ...rest }: ButtonProps) {
  // oxlint-disable-next-line react/button-has-type -- the default above is "button"
  return <button type={type} className={look(variant, className)} {...rest} />
}

type ButtonLinkProps = ComponentProps<'a'> & { href: string; variant?: Variant }

export function ButtonLink({ variant = 'ink', className, children, ...rest }: ButtonLinkProps) {
  return (
    <a className={look(variant, className)} {...rest}>
      {children}
    </a>
  )
}
