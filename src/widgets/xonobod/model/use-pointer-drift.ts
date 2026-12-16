import { useEffect, type RefObject } from 'react'

/** Gives depth: --drift runs from -0.5 to 0.5 as a mouse crosses the element. */
export function usePointerDrift(target: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = target.current
    const isWelcome =
      matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || !isWelcome) return undefined

    const onMove = ({ clientX }: PointerEvent) => {
      const { left, width } = element.getBoundingClientRect()
      element.style.setProperty('--drift', ((clientX - left) / width - 0.5).toFixed(3))
    }
    element.addEventListener('pointermove', onMove)
    return () => element.removeEventListener('pointermove', onMove)
  }, [target])
}
