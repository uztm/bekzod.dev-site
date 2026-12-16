import juniorHome from './images/junior-home.webp'
import juniorPayment from './images/junior-payment.webp'
import juniorShop from './images/junior-shop.webp'
import osishAsosiy from './images/osish-asosiy.webp'
import osishKurs from './images/osish-kurs.webp'
import osishKurslarim from './images/osish-kurslarim.webp'
import schoolHome from './images/school-home.webp'
import schoolPayment from './images/school-payment.webp'
import schoolSchedule from './images/school-schedule.webp'
import studentAttendance from './images/student-attendance.webp'
import studentGrades from './images/student-grades.webp'
import studentSchedule from './images/student-schedule.webp'
import uygoHome from './images/uygo-home.webp'
import uygoMap from './images/uygo-map.webp'
import uygoOrders from './images/uygo-orders.webp'
import workHistory from './images/work-history.webp'
import workIncome from './images/work-income.webp'
import workOrders from './images/work-orders.webp'
import type { MobileAppId } from './mobile-app-id'

interface AppLink {
  readonly place: 'appStore' | 'googlePlay' | 'web'
  readonly href: string
}

/** What stays the same in every language. */
interface MobileAppFacts {
  readonly name: string
  readonly links: readonly AppLink[]
  readonly screenshots: readonly [string, string, string]
}

export const MOBILE_APPS: Readonly<Record<MobileAppId, MobileAppFacts>> = {
  student: {
    name: 'PDP Student',
    links: [
      { place: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=com.tmbekzod.pdp.student' },
      { place: 'appStore', href: 'https://apps.apple.com/ru/app/pdp-student/id6791941579' },
      { place: 'web', href: 'https://mobile.pdp.uz/' },
    ],
    screenshots: [studentAttendance, studentSchedule, studentGrades],
  },
  uygo: {
    name: 'UYGO',
    links: [
      { place: 'appStore', href: 'https://apps.apple.com/uz/app/uygo/id6828390158' },
      { place: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=mobile.uygo.app' },
      { place: 'web', href: 'https://uygo.app' },
    ],
    screenshots: [uygoHome, uygoMap, uygoOrders],
  },
  work: {
    name: 'UyGo Work',
    links: [
      { place: 'appStore', href: 'https://apps.apple.com/uz/app/uygo-work/id6832322084' },
      { place: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=uz.uygo.courier' },
    ],
    screenshots: [workOrders, workIncome, workHistory],
  },
  osish: { name: 'ösiş.uz', links: [], screenshots: [osishAsosiy, osishKurs, osishKurslarim] },
  junior: {
    name: 'PDP Junior',
    links: [{ place: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=com.junior.pdp.uz' }],
    screenshots: [juniorHome, juniorShop, juniorPayment],
  },
  school: {
    name: 'PDP School',
    links: [
      { place: 'appStore', href: 'https://apps.apple.com/uz/app/pdp-school/id6807296022' },
      { place: 'googlePlay', href: 'https://play.google.com/store/apps/details?id=uz.pdpschool.lms' },
    ],
    screenshots: [schoolHome, schoolSchedule, schoolPayment],
  },
}
