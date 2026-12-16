import { useCopy } from '@/shared/i18n'
import { mobileAppCopy } from '../i18n/copy'
import { MOBILE_APP_IDS, type MobileAppId } from './mobile-app-id'
import { MOBILE_APPS } from './mobile-apps'

interface Labelled {
  readonly label: string
}

export interface MobileApp {
  readonly id: MobileAppId
  readonly name: string
  readonly text: string
  readonly note?: string
  readonly facts: readonly (Labelled & { readonly figure: string })[]
  readonly links: readonly (Labelled & { readonly href: string })[]
  readonly screens: readonly [Screen, Screen, Screen]
}

export interface Screen extends Labelled {
  readonly image: string
}

/** Every app in display order, in the visitor's language. */
export function useMobileApps(): readonly MobileApp[] {
  const copy = useCopy(mobileAppCopy)

  return MOBILE_APP_IDS.map((id) => {
    const { name, links, screenshots } = MOBILE_APPS[id]
    const { text, note, facts, screens, webLabel = 'Web' } = copy[id]
    const placeLabel = { appStore: 'App Store', googlePlay: 'Google Play', web: webLabel }

    return {
      id,
      name,
      text,
      ...(note && { note }),
      facts,
      links: links.map(({ place, href }) => ({ label: placeLabel[place], href })),
      screens: [
        { label: screens[0], image: screenshots[0] },
        { label: screens[1], image: screenshots[1] },
        { label: screens[2], image: screenshots[2] },
      ],
    }
  })
}
