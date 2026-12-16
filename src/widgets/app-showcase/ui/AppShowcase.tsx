import { useState } from 'react'
import { PhoneMockup, useMobileApps, type MobileApp } from '@/entities/mobile-app'
import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { classNames } from '@/shared/lib/class-names'
import { SectionTitle } from '@/shared/ui/section-title'
import { appShowcaseCopy } from '../i18n/copy'
import styles from './AppShowcase.module.css'

export function AppShowcase() {
  const copy = useCopy(appShowcaseCopy)
  const apps = useMobileApps()
  const [appId, setAppId] = useState<MobileApp['id']>('student')

  return (
    <section className={styles.apps} id={SECTION_ID.apps}>
      <div className={styles.top}>
        <SectionTitle>{copy.title}</SectionTitle>
        <div className={styles.switch} role="group" aria-label={copy.title}>
          {apps.map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={id === appId} onClick={() => setAppId(id)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {apps.map(
        (app) =>
          // The key starts every app on its first screen.
          app.id === appId && <AppStage key={app.id} app={app} screensLabel={copy.screens} />,
      )}
    </section>
  )
}

function AppStage({ app, screensLabel }: { app: MobileApp; screensLabel: string }) {
  const [screenIndex, setScreenIndex] = useState(0)
  const screen = app.screens[screenIndex] ?? app.screens[0]

  return (
    <div className={styles.stage}>
      <p className={classNames(styles.word, app.id === 'osish' && styles.wordOsish)} aria-hidden="true">
        {app.name}
      </p>

      <div className={styles.copy}>
        <p>{app.text}</p>
        {app.note ? (
          <p className={styles.appNote}>{app.note}</p>
        ) : (
          <div className={styles.appLinks}>
            {app.links.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        )}
      </div>

      <PhoneMockup className={styles.phone} screen={screen.image} alt={`${app.name}: ${screen.label}`} />

      <dl className={styles.facts}>
        {app.facts.map(({ figure, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{figure}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.screens} role="group" aria-label={screensLabel}>
        {app.screens.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === screenIndex}
            onClick={() => setScreenIndex(index)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
