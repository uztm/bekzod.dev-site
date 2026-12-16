import anorbank from './images/anorbank.webp'
import finnova from './images/finnova.webp'
import government from './images/government.webp'
import kassago from './images/kassago.webp'
import osish from './images/osish.webp'
import pdp from './images/pdp.webp'
import uygo from './images/uygo.webp'
import type { ProjectId } from './project-id'

/** What stays the same in every language. */
interface ProjectFacts {
  readonly name: string
  readonly year: string
  readonly image: string
  readonly href?: string
}

export const PROJECTS: Readonly<Record<ProjectId, ProjectFacts>> = {
  government: { name: 'Government', year: '2026', image: government },
  uygo: { name: 'UYGO', year: '2026', image: uygo, href: 'https://uygo.app' },
  kassago: { name: 'KassaGo', year: '2026', image: kassago },
  osish: { name: 'ösiş.uz', year: '2026', image: osish },
  anorbank: { name: 'Anorbank', year: '2025', image: anorbank },
  finnova: { name: 'Finnova', year: '2025', image: finnova, href: 'https://finnova.uz' },
  pdp: { name: 'PDP', year: '2022', image: pdp },
}
