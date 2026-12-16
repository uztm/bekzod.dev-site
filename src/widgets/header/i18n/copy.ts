import type { Dictionary } from '@/shared/i18n'

interface HeaderCopy {
  readonly work: string
  readonly apps: string
  readonly about: string
  readonly contact: string
}

export const headerCopy: Dictionary<HeaderCopy> = {
  uz: {
    work: 'Ishlar',
    apps: 'Ilovalar',
    about: 'Men haqimda',
    contact: 'Yozish',
  },
  ru: {
    work: 'Работа',
    apps: 'Приложения',
    about: 'Обо мне',
    contact: 'Написать',
  },
  en: {
    work: 'Work',
    apps: 'Apps',
    about: 'About',
    contact: 'Email me',
  },
}
