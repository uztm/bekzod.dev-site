import { describe, expect, it } from 'vitest'
import { skyAt } from './sky'
import { MINUTES_IN_DAY } from './town-time'

const daylight = { sunrise: 450, sunset: 1010 }

describe('skyAt', () => {
  it('has the sun up, the lamps out and dark text at noon', () => {
    const noon = skyAt(730, daylight)
    expect(noon).toMatchObject({ hasDarkText: true, lights: 0, brightness: 1, stars: 0 })
    expect(noon.sun.visible).toBe(true)
    expect(noon.moon.visible).toBe(false)
  })

  it('has the moon up, the lamps lit and white text at midnight', () => {
    const midnight = skyAt(0, daylight)
    expect(midnight).toMatchObject({ hasDarkText: false, lights: 1, stars: 1 })
    expect(midnight.sun.visible).toBe(false)
    expect(midnight.moon.visible).toBe(true)
  })

  it('never leaves the valid range at any minute of the day', () => {
    for (let minutes = 0; minutes < MINUTES_IN_DAY; minutes++) {
      const { top, low, lights, brightness, stars } = skyAt(minutes, daylight)
      for (const channel of [...top, ...low]) {
        expect(channel).toBeGreaterThanOrEqual(0)
        expect(channel).toBeLessThanOrEqual(255)
      }
      for (const share of [lights, brightness, stars]) {
        expect(share).toBeGreaterThanOrEqual(0)
        expect(share).toBeLessThanOrEqual(1)
      }
    }
  })
})
