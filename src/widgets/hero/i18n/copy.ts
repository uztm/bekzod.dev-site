import type { Dictionary } from '@/shared/i18n'

export type PillId = 'bank' | 'mobile' | 'gov' | 'mentor'

interface HeroCopy {
  readonly title: string
  readonly text: string
  readonly primary: string
  readonly secondary: string
  readonly portraitAlt: string
  readonly pills: Readonly<Record<PillId, string>>
}

export const heroCopy: Dictionary<HeroCopy> = {
  uz: {
    title: 'Bank va universitet ishlatadigan ilovalarni yarataman',
    text: 'Men Bekzod Temirovman, Toshkentda ishlaydigan senior frontend dasturchi. React, React Native va Vue’da yozaman, masofaviy ishga ochiqman.',
    primary: 'Menga yozing',
    secondary: 'Ishlarni ko‘rish',
    portraitAlt: 'Bekzod Temirov qora svitshotda, qo‘llarini chalishtirib, kulib turibdi',
    pills: {
      bank: 'Bank panellari',
      mobile: 'Mobil ilovalar',
      gov: 'Ichki tizimlar',
      mentor: 'Mentorlik',
    },
  },
  ru: {
    title: 'Делаю приложения, на которых работают банк и университет',
    text: 'Я Бекзод Темиров, senior frontend-разработчик из Ташкента. Пишу на React, React Native и Vue, открыт к удалённой работе.',
    primary: 'Написать мне',
    secondary: 'Смотреть работы',
    portraitAlt: 'Бекзод Темиров в чёрном свитшоте, со скрещёнными руками, улыбается',
    pills: {
      bank: 'Банковские панели',
      mobile: 'Мобильные приложения',
      gov: 'Внутренние системы',
      mentor: 'Менторство',
    },
  },
  en: {
    title: 'I build the apps behind a bank and a university',
    text: 'I’m Bekzod Temirov, a senior frontend engineer in Tashkent. I work in React, React Native and Vue, and I’m open to remote roles.',
    primary: 'Email me',
    secondary: 'See the work',
    portraitAlt: 'Bekzod Temirov in a black sweatshirt with his arms folded, smiling',
    pills: {
      bank: 'Banking panels',
      mobile: 'Mobile apps',
      gov: 'Internal systems',
      mentor: 'Mentoring',
    },
  },
}
