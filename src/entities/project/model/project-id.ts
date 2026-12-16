/** Newest year first. Inside 2026, running work comes before projects in development. */
export const PROJECT_IDS = ['government', 'uygo', 'kassago', 'osish', 'anorbank', 'finnova', 'pdp'] as const
export type ProjectId = (typeof PROJECT_IDS)[number]
