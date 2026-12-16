import type { Dictionary } from '@/shared/i18n'

import type { MobileAppId } from '../model/mobile-app-id'

export interface AppFact {
  readonly figure: string
  readonly label: string
}

export interface MobileAppCopy {
  readonly text: string
  /** Shown instead of the links while the app is in no store. */
  readonly note?: string
  readonly facts: readonly AppFact[]
  /** One label per screenshot, in the same order. */
  readonly screens: readonly [string, string, string]
  /** What to call the link to the app on the web. */
  readonly webLabel?: string
}

export const mobileAppCopy: Dictionary<Readonly<Record<MobileAppId, MobileAppCopy>>> = {
  uz: {
    student: {
      text: 'PDP University talabalari uchun dars jadvali, davomat, baholar va arizalar bitta ilovada.',
      facts: [
        {
          figure: '4,3',
          label: 'Google Play’dagi reyting',
        },
        {
          figure: '1000+',
          label: 'o‘rnatish',
        },
      ],
      screens: ['Davomat', 'Jadval', 'Baholar'],
      webLabel: 'Veb-versiya',
    },
    uygo: {
      text: 'Ko‘changizdagi do‘konlardan buyurtma: katalogdan tanlang yoki nima kerakligini yozing, kuryerni esa xaritada kuzating.',
      facts: [
        {
          figure: '2026',
          label: 'noyabrdan beri App Store’da',
        },
        {
          figure: '2',
          label: 'tilda: o‘zbek va rus',
        },
      ],
      screens: ['Bosh sahifa', 'Xarita', 'Buyurtmalar'],
      webLabel: 'Sayt',
    },
    work: {
      text: 'UYGO’ning ikkinchi tomoni: kuryer va ustalar shu yerda buyurtma oladi, yo‘lni ko‘radi va daromadini hisoblaydi.',
      facts: [
        {
          figure: '2026',
          label: 'noyabrdan beri App Store’da',
        },
        {
          figure: '2',
          label: 'kasb bitta ilovada: kuryer va usta',
        },
      ],
      screens: ['Buyurtmalar', 'Daromad', 'Tarix'],
    },
    osish: {
      text: 'Telefonda videokurslar: birinchi dars bepul, keyin kursni sotib olib, guruhda o‘qiysiz.',
      note: 'Ishlab chiqilmoqda, do‘konlarda hali yo‘q',
      facts: [
        {
          figure: '100',
          label: 'kishigacha guruhda',
        },
        {
          figure: '3',
          label: 'tilda',
        },
      ],
      screens: ['Kurslar', 'Kurs', 'Kurslarim'],
    },
    junior: {
      text: 'Ota-onalar davomatni kuzatadi va Payme, Click yoki Uzum Bank orqali to‘laydi. O‘quvchilar yig‘gan coinlarini sovg‘aga almashtiradi.',
      facts: [
        {
          figure: '1000+',
          label: 'o‘rnatish',
        },
        {
          figure: '3',
          label: 'xil to‘lov usuli',
        },
      ],
      screens: ['Bosh sahifa', 'Sovg‘alar', 'To‘lov'],
    },
    school: {
      text: 'Ota-onalar kunlik darslar, baholar, davomat va hisoblarni bir joyda ko‘radi, o‘qituvchiga ham shu yerdan yozadi.',
      facts: [
        {
          figure: '2026',
          label: 'sentabrdan beri App Store’da',
        },
        {
          figure: '50+',
          label: 'Google Play’dan o‘rnatish',
        },
      ],
      screens: ['Bosh sahifa', 'Jadval', 'To‘lovlar'],
    },
  },
  ru: {
    student: {
      text: 'Расписание, посещаемость, оценки и заявления студентов PDP University в одном приложении.',
      facts: [
        {
          figure: '4,3',
          label: 'рейтинг в Google Play',
        },
        {
          figure: '1000+',
          label: 'установок',
        },
      ],
      screens: ['Посещаемость', 'Расписание', 'Оценки'],
      webLabel: 'Веб-версия',
    },
    uygo: {
      text: 'Заказы из магазинов на вашей улице: выберите в каталоге или просто напишите, что нужно, и следите за курьером на карте.',
      facts: [
        {
          figure: '2026',
          label: 'с ноября в App Store',
        },
        {
          figure: '2',
          label: 'языка: узбекский и русский',
        },
      ],
      screens: ['Главная', 'Карта', 'Заказы'],
      webLabel: 'Сайт',
    },
    work: {
      text: 'Вторая сторона UYGO: курьеры и мастера берут здесь заказы, видят маршрут и считают заработок.',
      facts: [
        {
          figure: '2026',
          label: 'с ноября в App Store',
        },
        {
          figure: '2',
          label: 'профессии в одном приложении: курьер и мастер',
        },
      ],
      screens: ['Заказы', 'Доход', 'История'],
    },
    osish: {
      text: 'Видеокурсы в телефоне: первый урок бесплатный, дальше покупаете курс и учитесь в группе.',
      note: 'В разработке, в магазинах ещё нет',
      facts: [
        {
          figure: '100',
          label: 'человек в группе, не больше',
        },
        {
          figure: '3',
          label: 'языка',
        },
      ],
      screens: ['Курсы', 'Курс', 'Мои курсы'],
    },
    junior: {
      text: 'Родители следят за посещаемостью и платят через Payme, Click или Uzum Bank. Ученики меняют заработанные коины на подарки.',
      facts: [
        {
          figure: '1000+',
          label: 'установок',
        },
        {
          figure: '3',
          label: 'способа оплаты',
        },
      ],
      screens: ['Главная', 'Подарки', 'Оплата'],
    },
    school: {
      text: 'Родители видят уроки на день, оценки, посещаемость и счета в одном месте и там же пишут учителю.',
      facts: [
        {
          figure: '2026',
          label: 'с сентября в App Store',
        },
        {
          figure: '50+',
          label: 'установок в Google Play',
        },
      ],
      screens: ['Главная', 'Расписание', 'Платежи'],
    },
  },
  en: {
    student: {
      text: 'Timetable, attendance, grades and requests for PDP University students, in one app.',
      facts: [
        {
          figure: '4.3',
          label: 'rating on Google Play',
        },
        {
          figure: '1,000+',
          label: 'installs',
        },
      ],
      screens: ['Attendance', 'Timetable', 'Grades'],
      webLabel: 'Web version',
    },
    uygo: {
      text: 'Order from the shops on your street: pick from the catalogue or just write what you need, then watch the courier on the map.',
      facts: [
        {
          figure: '2026',
          label: 'in the App Store since November',
        },
        {
          figure: '2',
          label: 'languages, Uzbek and Russian',
        },
      ],
      screens: ['Home', 'Map', 'Orders'],
      webLabel: 'Website',
    },
    work: {
      text: 'The other side of UYGO: couriers and craftsmen take orders here, see the route and count what they earned.',
      facts: [
        {
          figure: '2026',
          label: 'in the App Store since November',
        },
        {
          figure: '2',
          label: 'jobs in one app, courier and craftsman',
        },
      ],
      screens: ['Orders', 'Income', 'History'],
    },
    osish: {
      text: 'Video courses on the phone: watch the first lesson free, buy the course and go on with a group.',
      note: 'In development, not in the stores yet',
      facts: [
        {
          figure: '100',
          label: 'people at most in a group',
        },
        {
          figure: '3',
          label: 'languages',
        },
      ],
      screens: ['Courses', 'A course', 'My courses'],
    },
    junior: {
      text: 'Parents follow attendance and pay through Payme, Click or Uzum Bank. Pupils trade the coins they earn for gifts.',
      facts: [
        {
          figure: '1,000+',
          label: 'installs',
        },
        {
          figure: '3',
          label: 'ways to pay',
        },
      ],
      screens: ['Home', 'Gifts', 'Payment'],
    },
    school: {
      text: 'Parents see the day’s lessons, grades, attendance and bills in one place, and write to the teacher there too.',
      facts: [
        {
          figure: '2026',
          label: 'in the App Store since September',
        },
        {
          figure: '50+',
          label: 'installs on Google Play',
        },
      ],
      screens: ['Home', 'Timetable', 'Payments'],
    },
  },
}
