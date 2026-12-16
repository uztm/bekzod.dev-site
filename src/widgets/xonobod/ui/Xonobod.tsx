import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { classNames } from '@/shared/lib/class-names'
import { SectionTitle } from '@/shared/ui/section-title'
import lights from './drawing/lights.svg?raw'
import mountains from './drawing/mountains.svg?raw'
import stars from './drawing/stars.svg?raw'
import town from './drawing/town.svg?raw'
import { xonobodCopy } from '../i18n/copy'
import { skyAt, type Sky, type SkyBody } from '../lib/sky'
import { daylightOn } from '../lib/town-time'
import { PLACE_IDS } from '../model/place'
import { usePointerDrift } from '../model/use-pointer-drift'
import { useScene } from '../model/use-scene'
import { useTownClock } from '../model/use-town-clock'
import { Artwork } from './Artwork'
import './scene.css'
import { TownClock } from './TownClock'
import styles from './Xonobod.module.css'

type SkyVariables = CSSProperties & Record<`--${string}`, string | number>

const skyVariables = (sky: Sky): SkyVariables => ({
  '--sky-top': `rgb(${sky.top.join()})`,
  '--sky-low': `rgb(${sky.low.join()})`,
  '--sky-text': sky.hasDarkText ? 'var(--ink)' : '#fff',
  '--lights': sky.lights.toFixed(3),
  '--bright': sky.brightness.toFixed(3),
  '--stars': sky.stars.toFixed(3),
})

const bodyStyle = ({ left, top, visible }: SkyBody): CSSProperties => ({
  left: `${left}%`,
  top: `${top}%`,
  opacity: visible ? 1 : 0,
})

/** A drawing of the town under a sky that follows its real time of day. */
export function Xonobod() {
  const copy = useCopy(xonobodCopy)
  const root = useRef<HTMLElement>(null)
  const { scroller, place, pickPlace } = useScene()
  const { minutes, isFollowing, pickTime, followNow } = useTownClock()
  const [daylight] = useState(() => daylightOn(new Date()))
  const sky = useMemo(() => skyAt(minutes, daylight), [minutes, daylight])
  usePointerDrift(root)

  return (
    <section className={styles.xonobod} id={SECTION_ID.xonobod} ref={root} style={skyVariables(sky)}>
      <div className={styles.sceneSky} aria-hidden="true">
        <Artwork svg={stars} />
        <span className={styles.sun} style={bodyStyle(sky.sun)} />
        <span className={styles.moon} style={bodyStyle(sky.moon)} />
      </div>

      <div className={styles.copy}>
        <SectionTitle className={styles.title}>{copy.title}</SectionTitle>
        <div className={styles.card} aria-live="polite">
          <h3>{copy.items[place].name}</h3>
          <p>{copy.items[place].text}</p>
        </div>
      </div>

      <div className={styles.sceneScroll} ref={scroller}>
        <div className={styles.scene} role="img" aria-label={copy.scene}>
          <Artwork className={classNames(styles.sceneLayer, styles.sceneFar)} svg={mountains} />
          <Artwork className={classNames(styles.sceneLayer, styles.sceneNear)} svg={town + lights} />
        </div>
      </div>

      <div className={styles.bar}>
        <div className={styles.places} role="group" aria-label={copy.places}>
          {PLACE_IDS.map((id) => (
            <button key={id} type="button" aria-pressed={id === place} onClick={() => pickPlace(id)}>
              {copy.items[id].name}
            </button>
          ))}
        </div>
        <TownClock
          label={copy.clock}
          nowLabel={copy.now}
          minutes={minutes}
          isFollowing={isFollowing}
          onPick={pickTime}
          onNow={followNow}
        />
      </div>
    </section>
  )
}
