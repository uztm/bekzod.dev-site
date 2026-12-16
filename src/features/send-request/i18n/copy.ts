import type { Dictionary } from '@/shared/i18n'

export interface RequestCopy {
  readonly name: string
  readonly reach: string
  readonly reachHint: string
  readonly topic: string
  readonly topics: readonly string[]
  readonly message: string
  readonly messageHint: string
  readonly send: string
  readonly subject: string
  readonly sentTitle: string
  readonly sent: string
  readonly copyText: string
  readonly copiedText: string
  readonly again: string
}

export const requestCopy: Dictionary<RequestCopy> = {
  uz: {
    name: 'Ismingiz',
    reach: 'Telefon, Telegram yoki pochta',
    reachHint: 'Javobni qayerga yozishni bilishim uchun',
    topic: 'Nima haqida?',
    topics: ['Sayt', 'Mobil ilova', 'UI/UX dizayn', 'Vakansiya', 'Boshqa'],
    message: 'Batafsil yozing',
    messageHint: 'Nima kerak, qachongacha, havolalar bo‘lsa',
    send: 'Arizani yuborish',
    subject: 'bekzod.dev saytidan ariza',
    sentTitle: 'Xat pochtangizda tayyor',
    sent: 'U yerda «Yuborish»ni bossangiz, ariza menga keladi. Pochta ochilmagan bo‘lsa, matnni nusxalab, istalgan yo‘l bilan yuboring.',
    copyText: 'Matnni nusxalash',
    copiedText: 'Matn nusxalandi',
    again: 'Arizani o‘zgartirish',
  },
  ru: {
    name: 'Ваше имя',
    reach: 'Телефон, Telegram или почта',
    reachHint: 'Чтобы я знал, куда ответить',
    topic: 'О чём речь?',
    topics: ['Сайт', 'Мобильное приложение', 'UI/UX-дизайн', 'Вакансия', 'Другое'],
    message: 'Расскажите подробнее',
    messageHint: 'Что нужно, к какому сроку, ссылки, если есть',
    send: 'Отправить заявку',
    subject: 'Заявка с bekzod.dev',
    sentTitle: 'Письмо готово в вашей почте',
    sent: 'Нажмите там «Отправить», и заявка придёт мне. Если почта не открылась, скопируйте текст и пришлите любым способом.',
    copyText: 'Скопировать текст',
    copiedText: 'Текст скопирован',
    again: 'Изменить заявку',
  },
  en: {
    name: 'Your name',
    reach: 'Phone, Telegram or email',
    reachHint: 'So I know where to answer',
    topic: 'What is it about?',
    topics: ['Website', 'Mobile app', 'UI/UX design', 'A job', 'Something else'],
    message: 'Tell me about it',
    messageHint: 'What you need, by when, links if you have them',
    send: 'Send the request',
    subject: 'Request from bekzod.dev',
    sentTitle: 'Your mail app has the letter',
    sent: 'Press send there and it reaches me. If no mail app opened, copy the text and send it any way you like.',
    copyText: 'Copy the text',
    copiedText: 'Text copied',
    again: 'Edit the request',
  },
}
