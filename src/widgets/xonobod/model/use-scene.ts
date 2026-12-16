import { useCallback, useEffect, useRef, useState } from 'react'
import { createCableCar } from '../lib/cable-car'
import { replayAnimation } from '../lib/replay-animation'
import { createWindSound } from '../lib/wind-sound'
import { isPlaceId, PLACE_CENTRE, type PlaceId } from './place'

const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

interface SceneControls {
  readonly act: (place: PlaceId) => void
  readonly centre: (place: PlaceId, behavior: ScrollBehavior) => void
}

/**
 * The drawing is static markup, so its moving parts are driven through the DOM.
 * Which place is picked stays in React, because the card and the buttons show it too.
 */
export function useScene() {
  const scroller = useRef<HTMLDivElement>(null)
  const controls = useRef<SceneControls>(null)
  const [place, setPlace] = useState<PlaceId>('hill')

  useEffect(() => {
    const scene = scroller.current
    if (!scene) return undefined
    const cableCar = createCableCar(scene)
    const wind = createWindSound()

    const act = (id: PlaceId): void => {
      switch (id) {
        case 'fozilmon':
          return replayAnimation(scene, '.dove, .ripple')
        case 'hill':
          wind.blow()
          return replayAnimation(scene, '.sway, .gust, .flying, .wheel-turn')
        case 'cable':
          return cableCar.ride({ animated: !prefersCalm() })
        case 'dam':
          return replayAnimation(scene, '.spill, .mist')
        case 'river':
          return replayAnimation(scene, '.fish, .splash')
      }
    }

    // On a narrow screen the drawing is wider than the window and scrolls sideways.
    const centre = (id: PlaceId, behavior: ScrollBehavior): void =>
      scene.scrollTo({ left: PLACE_CENTRE[id] * scene.scrollWidth - scene.clientWidth / 2, behavior })

    const onClick = ({ target }: MouseEvent) => {
      const id = target instanceof Element && target.closest('[data-place]')?.getAttribute('data-place')
      if (!isPlaceId(id)) return
      setPlace(id)
      act(id)
    }

    controls.current = { act, centre }
    centre('hill', 'auto')
    scene.addEventListener('click', onClick)
    return () => {
      scene.removeEventListener('click', onClick)
      cableCar.stop()
      wind.close()
    }
  }, [])

  useEffect(() => {
    scroller.current?.querySelectorAll('[data-place]').forEach((element) => {
      element.classList.toggle('is-picked', element.getAttribute('data-place') === place)
    })
  }, [place])

  const pickPlace = useCallback((id: PlaceId) => {
    setPlace(id)
    controls.current?.act(id)
    controls.current?.centre(id, prefersCalm() ? 'auto' : 'smooth')
  }, [])

  return { scroller, place, pickPlace }
}
