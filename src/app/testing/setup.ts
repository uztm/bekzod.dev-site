import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom lays nothing out, so the few browser features the page asks about are stood in for here.
vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query }))
Element.prototype.scrollTo = () => undefined
window.scrollBy = () => undefined
Object.assign(SVGElement.prototype, {
  getTotalLength: () => 0,
  getPointAtLength: () => ({ x: 0, y: 0 }),
})

afterEach(() => {
  cleanup()
  localStorage.clear()
})
