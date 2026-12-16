import type { ComponentProps } from 'react'
import portrait from './portrait.webp'

type PortraitProps = Omit<ComponentProps<'img'>, 'src' | 'width' | 'height'> & { alt: string }

/** The owner's photo, cut out of its background. */
export function Portrait({ alt, ...rest }: PortraitProps) {
  return <img {...rest} src={portrait} alt={alt} width="892" height="1271" />
}
