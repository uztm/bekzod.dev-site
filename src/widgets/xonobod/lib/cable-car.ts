const RIDE_MS = 7000
/** The first cabin hangs a little way down from the top station. */
const FIRST_CABIN = 1 / 24

interface CableCar {
  /** Takes every cabin half a turn round the rope. */
  readonly ride: (options: { animated: boolean }) => void
  readonly stop: () => void
}

const easeInOut = (share: number): number => share * share * (3 - 2 * share)

/**
 * Cabins share one closed rope, down the front and back up behind.
 * A cabin is drawn twice, by day and by night, so both copies carry the same number.
 */
export function createCableCar(scene: Element): CableCar {
  const rope = scene.querySelector<SVGPathElement>('[data-rope]')
  const cabins = [...scene.querySelectorAll<SVGGElement>('[data-cabin]')]
  const count = new Set(cabins.map((cabin) => cabin.dataset.cabin)).size
  let turned = 0
  let frame = 0

  function hang(turn: number) {
    if (!rope) return
    const length = rope.getTotalLength()
    cabins.forEach((cabin) => {
      const share = (Number(cabin.dataset.cabin) / count + FIRST_CABIN + turn) % 1
      const { x, y } = rope.getPointAtLength(share * length)
      cabin.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
    })
  }

  function ride({ animated }: { animated: boolean }) {
    cancelAnimationFrame(frame)
    const from = turned
    const start = performance.now()
    const duration = animated ? RIDE_MS : 1

    const step = (now: number) => {
      const share = Math.max(0, Math.min(1, (now - start) / duration))
      turned = from + easeInOut(share) / 2
      hang(turned)
      if (share < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  hang(turned)
  return { ride, stop: () => cancelAnimationFrame(frame) }
}
