import type { Dictionary } from '@/shared/i18n'

import type { ProjectId } from '../model/project-id'

export interface ProjectCopy {
  /** Only where the name itself is translated. */
  readonly name?: string
  readonly type: string
  readonly role: string
  readonly dates: string
  readonly alt: string
  readonly text: string
  readonly linkLabel?: string
}

export const projectCopy: Dictionary<Readonly<Record<ProjectId, ProjectCopy>>> = {
  uz: {
    government: {
      name: 'Davlat',
      type: 'tizimlar',
      role: 'Senior frontend dasturchi',
      dates: '2026-yil avgustdan',
      alt: 'Qora tosh devordagi chetlari yorug‘ yumaloq seyf eshigi',
      text: 'Maxfiy ma’lumotlarga rol bo‘yicha kirish beriladigan ichki veb-tizimlar, Vue’da. Frontend arxitekturasi va kod standartlari menda.',
    },
    uygo: {
      type: 'yetkazish',
      role: 'Frontend va mobil dasturchi, UI/UX',
      dates: '2026-yil sentabrdan',
      alt: 'Telefonda UYGO ilovasi nima kerakligini so‘rayapti',
      text: 'Nima kerakligini oddiy xabardek yozasiz, kuryer yaqin do‘kondan olib keladi. Mijoz va kuryer ilovalari hamda admin panelning dizayni ham, kodi ham menda: React Native va React.',
      linkLabel: 'uygo.app’ni ochish',
    },
    kassago: {
      type: 'kassa',
      role: 'Frontend va mobil dasturchi, UI/UX',
      dates: 'ishlab chiqilmoqda',
      alt: 'KassaGo kassasi: chapda mahsulotlar, o‘ngda xaridor savati',
      text: 'UYGO bilan ishlaydigan do‘konlar uchun kassa va bek-ofis: savdo, ombor, xaridlar, nasiya va xodimlar huquqlari bitta React ilovada.',
    },
    osish: {
      type: 'kurslar',
      role: 'Frontend va mobil dasturchi, UI/UX',
      dates: 'ishlab chiqilmoqda',
      alt: 'ösiş.uz ilovasining ikki ekrani: kurslar ro‘yxati va darslari bilan kurs',
      text: 'Videokurslar: birinchi dars bepul, sotib olgandan keyin 100 kishigacha guruhda o‘qiladi. Mobil ilova, admin panel va saytning dizayni va kodi ustida ishlayapman, hammasi uch tilda.',
    },
    anorbank: {
      type: 'bank',
      role: 'Frontend dasturchi',
      dates: '2025-yil sentabr – 2026-yil sentabr',
      alt: 'To‘q sariq sahrodagi qora tosh minora ko‘rinishidagi bankomat',
      text: 'Billing, Mastercard tranzaksiyalari va bankomatlar kliringi uchun admin panellar: operatsion bo‘limda qo‘l mehnati kamaydi. Loyihalarni Angular’dan React’ga ham o‘tkazdim.',
    },
    finnova: {
      type: 'sayt',
      role: 'LLC Devops’da dasturchi',
      dates: '2025-yil mart – sentabr',
      alt: 'finnova.uz bosh sahifasi',
      text: 'Fintex kompaniya sayti: Figma’dagi dizayndan tayyor Angular sahifalargacha.',
      linkLabel: 'finnova.uz’ni ochish',
    },
    pdp: {
      type: 'ilovalar',
      role: 'ECMA’da software engineer',
      dates: '2022–2025 va 2026-yil maydan',
      alt: 'Qora poydevorda turgan telefonda PDP Student ilovasi',
      text: 'PDP University o‘quv platformasini iOS, Android va veb uchun noldan qurdim, App Store va Google Play tekshiruvidan o‘tkazdim.',
    },
  },
  ru: {
    government: {
      name: 'Госсектор',
      type: 'системы',
      role: 'Senior frontend-разработчик',
      dates: 'с августа 2026',
      alt: 'Круглая дверь хранилища со светящимся краем в стене из чёрного камня',
      text: 'Внутренние веб-системы на Vue с ролевым доступом к чувствительным данным. Отвечаю за архитектуру фронтенда и стандарты кода.',
    },
    uygo: {
      type: 'доставка',
      role: 'Frontend, мобильная разработка и UI/UX',
      dates: 'с сентября 2026',
      alt: 'Приложение UYGO на телефоне спрашивает, что вам нужно',
      text: 'Пишете, что нужно, как обычное сообщение, и курьер приносит это из магазина рядом. Делаю дизайн и код: приложения для клиентов и курьеров и админ-панель на React Native и React.',
      linkLabel: 'Открыть uygo.app',
    },
    kassago: {
      type: 'касса',
      role: 'Frontend, мобильная разработка и UI/UX',
      dates: 'в разработке',
      alt: 'Касса KassaGo: слева товары, справа корзина покупателя',
      text: 'Касса и бэк-офис для магазинов, которые работают с UYGO: продажи, склад, закупки, долги покупателей и права сотрудников в одном приложении на React.',
    },
    osish: {
      type: 'курсы',
      role: 'Frontend, мобильная разработка и UI/UX',
      dates: 'в разработке',
      alt: 'Два экрана приложения ösiş.uz: список курсов и курс с уроками',
      text: 'Видеокурсы: первый урок бесплатный, а после покупки учёба идёт в группе до 100 человек. Делаю дизайн и код мобильного приложения, админ-панели и сайта, всё на трёх языках.',
    },
    anorbank: {
      type: 'банк',
      role: 'Frontend-разработчик',
      dates: 'сентябрь 2025 – сентябрь 2026',
      alt: 'Банкомат в виде башни из чёрного камня в оранжевой пустыне',
      text: 'Админ-панели для биллинга, транзакций Mastercard и клиринга банкоматов: у операционного отдела стало меньше ручной работы. Также перенёс проекты с Angular на React.',
    },
    finnova: {
      type: 'сайт',
      role: 'Разработчик в LLC Devops',
      dates: 'март – сентябрь 2025',
      alt: 'Главная страница finnova.uz',
      text: 'Сайт финтех-компании: от дизайна в Figma до готовых страниц на Angular.',
      linkLabel: 'Открыть finnova.uz',
    },
    pdp: {
      type: 'приложения',
      role: 'Software engineer в ECMA',
      dates: '2022–2025 и с мая 2026',
      alt: 'Приложение PDP Student на телефоне, который стоит на чёрном постаменте',
      text: 'С нуля сделал учебную платформу PDP University для iOS, Android и веба и провёл её через модерацию App Store и Google Play.',
    },
  },
  en: {
    government: {
      name: 'Government',
      type: 'systems',
      role: 'Senior frontend engineer',
      dates: 'since Aug 2026',
      alt: 'A round vault door glowing at the edges in a black stone wall between desert cliffs',
      text: 'Internal web systems in Vue, with role-based access to sensitive data. I set the frontend architecture and the code standards.',
    },
    uygo: {
      type: 'delivery',
      role: 'Frontend and mobile developer, UI/UX designer',
      dates: 'since Sep 2026',
      alt: 'The UYGO app on a phone, asking what you need',
      text: 'You write what you need like a chat message, and a courier brings it from a shop nearby. I design and build the customer app, the courier app and the admin panel in React Native and React.',
      linkLabel: 'Visit uygo.app',
    },
    kassago: {
      type: 'till',
      role: 'Frontend and mobile developer, UI/UX designer',
      dates: 'in development',
      alt: 'The KassaGo till: goods on the left, the customer’s basket on the right',
      text: 'A till and back office for shops that work with UYGO: sales, stock, purchases, customer credit and staff rights in one React app.',
    },
    osish: {
      type: 'courses',
      role: 'Frontend and mobile developer, UI/UX designer',
      dates: 'in development',
      alt: 'Two screens of the ösiş.uz app: the course list and a course with its lessons',
      text: 'Video courses where the first lesson is free and buyers go on in a group of up to 100. I’m designing and building the mobile app, the admin panel and the website, each in three languages.',
    },
    anorbank: {
      type: 'bank',
      role: 'Frontend engineer',
      dates: 'Sep 2025 to Sep 2026',
      alt: 'A cash machine built as a black stone tower in an orange desert',
      text: 'Admin panels for billing, Mastercard transactions and cash machine clearing, which cut manual work for the operations team. I also moved projects from Angular to React.',
    },
    finnova: {
      type: 'website',
      role: 'Developer at LLC Devops',
      dates: 'Mar to Sep 2025',
      alt: 'The home page of finnova.uz',
      text: 'A fintech company’s website, from the Figma design to the finished Angular pages.',
      linkLabel: 'Visit finnova.uz',
    },
    pdp: {
      type: 'apps',
      role: 'Software engineer at ECMA',
      dates: '2022 to 2025, and since May 2026',
      alt: 'The PDP Student app on a phone standing on a black plinth',
      text: 'I built PDP University’s learning platform from scratch for iOS, Android and the web, and took it through App Store and Google Play review.',
    },
  },
}
