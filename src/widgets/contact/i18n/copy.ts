import type { Dictionary } from '@/shared/i18n'

interface ContactCopy {
  readonly title: string
  readonly text: string
  readonly copy: string
  readonly copied: string
}

export const contactCopy: Dictionary<ContactCopy> = {
  uz: {
    title: 'Vakansiya yoki loyiha bormi?',
    text: 'Arizani to‘ldiring yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling.',
    copy: 'Manzilni nusxalash',
    copied: 'Manzil nusxalandi',
  },
  ru: {
    title: 'Есть вакансия или проект?',
    text: 'Заполните заявку или сразу звоните и пишите.',
    copy: 'Скопировать адрес',
    copied: 'Адрес скопирован',
  },
  en: {
    title: 'Got a role or a project?',
    text: 'Fill in the form, or call and write to me directly.',
    copy: 'Copy address',
    copied: 'Address copied',
  },
}
