import type { Dictionary } from '@/shared/i18n'

export interface BadgeCopy {
  readonly name: string
  readonly role: string
  readonly place: string
  readonly alt: string
}

interface AboutCopy {
  readonly title: string
  readonly text: string
  readonly badge: BadgeCopy
  readonly teaching: { readonly figure: string; readonly text: string }
  readonly stackTitle: string
  readonly languagesTitle: string
  readonly languages: string
  readonly educationTitle: string
  readonly education: string
}

export const aboutCopy: Dictionary<AboutCopy> = {
  uz: {
    title: 'Keyingi dasturchi ham tushunadigan kod yozaman',
    text: 'Katta frontendlarni Feature-Sliced Design bo‘yicha bo‘laman, shunda jamoa bir-biriga xalaqit bermay ishlaydi. FastAPI va Django’ni bilganim uchun backend jamoasi bilan API’ni tez kelishaman.',
    badge: {
      name: 'Bekzod Temirov',
      role: 'Senior frontend dasturchi',
      place: 'Toshkent',
      alt: 'Bekzodning beydjdagi surati',
    },
    teaching: {
      figure: '100+',
      text: 'talaba IT Park Uzbekistan’da mendan frontend o‘rgandi. Anorbank’ning Anor Accelerator dasturida junior dasturchilarga mentorlik qildim.',
    },
    stackTitle: 'Nimalar bilan ishlayman',
    languagesTitle: 'Tillar',
    languages: 'O‘zbek, rus (C1) va ingliz (B2)',
    educationTitle: 'Ta’lim',
    education: 'Dasturiy injiniring, PDP University, 2026',
  },
  ru: {
    title: 'Пишу так, чтобы следующий разработчик разобрался',
    text: 'Большие фронтенды делю по Feature-Sliced Design, чтобы команда работала и не мешала друг другу. Знаком с FastAPI и Django, поэтому быстро договариваюсь с бэкендом об API.',
    badge: {
      name: 'Бекзод Темиров',
      role: 'Senior frontend-разработчик',
      place: 'Ташкент',
      alt: 'Портрет Бекзода на бейдже',
    },
    teaching: {
      figure: '100+',
      text: 'студентов учились у меня фронтенду в IT Park Uzbekistan. В программе Anor Accelerator я был наставником junior-разработчиков.',
    },
    stackTitle: 'С чем работаю',
    languagesTitle: 'Языки',
    languages: 'Узбекский, русский (C1) и английский (B2)',
    educationTitle: 'Образование',
    education: 'Программная инженерия, PDP University, 2026',
  },
  en: {
    title: 'I care that the next developer can read it',
    text: 'I split every large frontend by Feature-Sliced Design, so a team can work on it without getting in each other’s way. I know enough FastAPI and Django to agree an API quickly with the backend team.',
    badge: {
      name: 'Bekzod Temirov',
      role: 'Senior frontend engineer',
      place: 'Tashkent',
      alt: 'Portrait of Bekzod on his badge',
    },
    teaching: {
      figure: '100+',
      text: 'students learned frontend with me at IT Park Uzbekistan. At Anorbank’s Anor Accelerator I mentored junior developers.',
    },
    stackTitle: 'What I work with',
    languagesTitle: 'Languages',
    languages: 'Uzbek, Russian (C1) and English (B2)',
    educationTitle: 'Education',
    education: 'Software engineering, PDP University, 2026',
  },
}
