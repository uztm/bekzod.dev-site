/** All times here are minutes since midnight in Xonobod. */
export const MINUTES_IN_DAY = 1440

/** Uzbekistan keeps UTC+5 all year. */
const UTC_OFFSET_MS = 5 * 3600e3
const LATITUDE = 0.7121
const EARTH_TILT = 0.4093
const SOLAR_NOON = 728
/** The sun's upper edge shows a little before its centre rises. */
const HORIZON = -0.0145

export interface Daylight {
  readonly sunrise: number
  readonly sunset: number
}

/** A date whose UTC fields read as the local time of the town. */
const inTown = (now: Date): Date => new Date(now.getTime() + UTC_OFFSET_MS)

export function townMinutes(now: Date): number {
  const local = inTown(now)
  return local.getUTCHours() * 60 + local.getUTCMinutes()
}

export function daylightOn(now: Date): Daylight {
  const local = inTown(now)
  const year = local.getUTCFullYear()
  const dayOfYear =
    (Date.UTC(year, local.getUTCMonth(), local.getUTCDate()) - Date.UTC(year, 0, 1)) / (24 * 3600e3)
  const declination = -EARTH_TILT * Math.cos((2 * Math.PI * (dayOfYear + 10)) / 365)
  const hourAngle = Math.acos(
    (HORIZON - Math.sin(LATITUDE) * Math.sin(declination)) / (Math.cos(LATITUDE) * Math.cos(declination)),
  )
  const halfDay = (hourAngle / Math.PI) * (MINUTES_IN_DAY / 2)
  return { sunrise: SOLAR_NOON - halfDay, sunset: SOLAR_NOON + halfDay }
}

const twoDigits = (value: number): string => String(value).padStart(2, '0')

export const formatClock = (minutes: number): string =>
  `${twoDigits(Math.floor(minutes / 60))}:${twoDigits(minutes % 60)}`
