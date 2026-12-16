import { describe, expect, it } from 'vitest'
import { daylightOn, formatClock, townMinutes } from './town-time'

describe('townMinutes', () => {
  it('reads the clock at UTC+5 whatever the visitor’s own time zone is', () => {
    expect(townMinutes(new Date('2026-12-16T09:30:00Z'))).toBe(14 * 60 + 30)
  })

  it('wraps past midnight', () => {
    expect(townMinutes(new Date('2026-12-16T19:05:00Z'))).toBe(5)
  })
})

const lengthOn = (date: string) => {
  const { sunrise, sunset } = daylightOn(new Date(date))
  return sunset - sunrise
}

describe('daylightOn', () => {
  it('gives about nine hours of light in December and fifteen in June', () => {
    expect(lengthOn('2026-12-21T07:00:00Z') / 60).toBeCloseTo(9.3, 0)
    expect(lengthOn('2026-06-21T07:00:00Z') / 60).toBeCloseTo(15.1, 0)
  })

  it('uses the date in the town, which is already tomorrow late in the UTC evening', () => {
    expect(daylightOn(new Date('2026-03-01T20:00:00Z'))).toEqual(daylightOn(new Date('2026-03-02T07:00:00Z')))
  })
})

describe('formatClock', () => {
  it.each([
    [0, '00:00'],
    [65, '01:05'],
    [1439, '23:59'],
  ])('writes %i minutes as %s', (minutes, text) => {
    expect(formatClock(minutes)).toBe(text)
  })
})
