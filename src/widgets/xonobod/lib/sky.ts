import { MINUTES_IN_DAY, type Daylight } from './town-time'

type Rgb = readonly [red: number, green: number, blue: number]

interface SkyStop {
  /** The sun's height: -1 deep night, 0 the horizon, 1 noon. */
  readonly height: number
  readonly top: Rgb
  readonly low: Rgb
  /** How strongly the windows and lamps glow. */
  readonly lights: number
  /** How much daylight falls on the town. */
  readonly brightness: number
}

const NIGHT: SkyStop = { height: -1, top: [6, 10, 32], low: [30, 44, 98], lights: 1, brightness: 0.4 }
const NOON: SkyStop = { height: 1, top: [109, 191, 230], low: [234, 248, 253], lights: 0, brightness: 1 }

const STOPS: readonly SkyStop[] = [
  NIGHT,
  { height: -0.35, top: [24, 31, 84], low: [196, 84, 62], lights: 0.95, brightness: 0.55 },
  { height: 0, top: [64, 92, 172], low: [255, 160, 92], lights: 0.55, brightness: 0.82 },
  { height: 0.3, top: [124, 196, 232], low: [255, 226, 196], lights: 0, brightness: 1 },
  NOON,
]

/** Dusk lasts this many minutes. */
const DUSK = 80
/** Above this luminance dark text reads better than white. */
const LIGHT_SKY = 0.18

export interface SkyBody {
  /** Percent of the sky's width and height. */
  readonly left: number
  readonly top: number
  readonly visible: boolean
}

export interface Sky {
  readonly top: Rgb
  readonly low: Rgb
  readonly hasDarkText: boolean
  readonly lights: number
  readonly brightness: number
  readonly stars: number
  readonly sun: SkyBody
  readonly moon: SkyBody
}

const clamp = (value: number): number => Math.max(0, Math.min(1, value))
const mix = (from: number, to: number, share: number): number => from + (to - from) * share
const mixRgb = (from: Rgb, to: Rgb, share: number): Rgb => [
  Math.round(mix(from[0], to[0], share)),
  Math.round(mix(from[1], to[1], share)),
  Math.round(mix(from[2], to[2], share)),
]

const linear = (channel: number): number => {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

const luminance = ([red, green, blue]: Rgb): number =>
  0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue)

function sunHeight(minutes: number, { sunrise, sunset }: Daylight): number {
  if (minutes > sunrise && minutes < sunset) {
    return Math.sin((Math.PI * (minutes - sunrise)) / (sunset - sunrise))
  }
  const toHorizon = Math.min(
    Math.abs(minutes - sunrise),
    Math.abs(minutes - sunset),
    Math.abs(minutes + MINUTES_IN_DAY - sunset),
    Math.abs(minutes - MINUTES_IN_DAY - sunrise),
  )
  return -Math.min(1, toHorizon / DUSK)
}

/** Share 0 is the rise on the left, 1 the setting on the right. */
const onArc = (share: number): SkyBody => ({
  left: 36 + share * 58,
  top: 74 - Math.sin(Math.PI * share) * 62,
  visible: share > -0.06 && share < 1.06,
})

export function skyAt(minutes: number, daylight: Daylight): Sky {
  const { sunrise, sunset } = daylight
  const height = sunHeight(minutes, daylight)
  const above = STOPS.find((stop) => stop.height >= height) ?? NOON
  const below = STOPS.findLast((stop) => stop.height < height) ?? NIGHT
  const share = above === below ? 0 : clamp((height - below.height) / (above.height - below.height))
  const top = mixRgb(below.top, above.top, share)

  const sinceSunset = (minutes + MINUTES_IN_DAY - sunset) % MINUTES_IN_DAY
  const nightLength = MINUTES_IN_DAY - sunset + sunrise

  return {
    top,
    low: mixRgb(below.low, above.low, share),
    hasDarkText: luminance(top) > LIGHT_SKY,
    lights: mix(below.lights, above.lights, share),
    brightness: mix(below.brightness, above.brightness, share),
    stars: clamp(-height * 1.3),
    sun: onArc((minutes - sunrise) / (sunset - sunrise)),
    moon: onArc(sinceSunset > nightLength ? 2 : sinceSunset / nightLength),
  }
}
