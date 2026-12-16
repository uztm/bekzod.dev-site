export const PLACE_IDS = ['fozilmon', 'hill', 'cable', 'dam', 'river'] as const
export type PlaceId = (typeof PLACE_IDS)[number]

export const isPlaceId = (value: unknown): value is PlaceId => PLACE_IDS.some((id) => id === value)

/** Where each place stands across the drawing, from 0 at the left edge to 1 at the right. */
export const PLACE_CENTRE: Readonly<Record<PlaceId, number>> = {
  fozilmon: 260 / 1600,
  hill: 800 / 1600,
  cable: 1110 / 1600,
  dam: 1400 / 1600,
  river: 960 / 1600,
}
