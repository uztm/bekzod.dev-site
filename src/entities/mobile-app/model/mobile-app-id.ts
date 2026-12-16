/** In display order. */
export const MOBILE_APP_IDS = ['student', 'uygo', 'work', 'osish', 'junior', 'school'] as const
export type MobileAppId = (typeof MOBILE_APP_IDS)[number]
