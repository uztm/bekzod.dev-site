import type { Dictionary } from '@/shared/i18n'

interface AppShowcaseCopy {
  readonly title: string
  readonly screens: string
}

export const appShowcaseCopy: Dictionary<AppShowcaseCopy> = {
  uz: {
    title: 'Mobil ilovalarim',
    screens: 'Ekranlar',
  },
  ru: {
    title: 'Мои приложения',
    screens: 'Экраны',
  },
  en: {
    title: 'Mobile apps I built',
    screens: 'Screens',
  },
}
