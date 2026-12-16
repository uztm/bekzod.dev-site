export interface WorkElements {
  readonly section: HTMLElement
  readonly pin: HTMLElement
  readonly side: HTMLElement
  readonly stage: HTMLElement
  readonly list: HTMLElement
}

export interface RowFollower {
  /** Shows a row at once and scrolls the page to where that row belongs. */
  readonly goTo: (index: number) => void
  readonly stop: () => void
}

/** How long a chosen row stays put while the page scrolls towards it. */
const HOLD_MS = 900

const clamp = (value: number): number => Math.max(0, Math.min(1, value))

const middleOf = (element: Element): number => {
  const box = element.getBoundingClientRect()
  return box.top + box.height / 2
}

/**
 * Scrolling through the section walks its rows one by one.
 *
 * Where CSS pins the section, the scroll distance is shared out between the rows and the list slides along
 * with it. Elsewhere (phones, very tall windows) the row nearest the reading line wins.
 */
export function followRows(elements: WorkElements, onRow: (index: number) => void): RowFollower {
  const { section, pin, side, stage, list } = elements
  const rows = [...list.children]
  const listeners = new AbortController()
  const { signal } = listeners
  let frame = 0
  let heldUntil = 0
  let scrolled = false

  const isPinned = () => getComputedStyle(pin).position === 'sticky'

  /** Right under the picture where it sticks on top of the list, otherwise half-way down the window. */
  function readingLine(): number {
    const [firstRow] = rows
    if (!firstRow) return innerHeight / 2
    const picture = stage.getBoundingClientRect()
    const row = firstRow.getBoundingClientRect()
    const isAboveList = picture.left <= row.left
    if (!isAboveList) return innerHeight / 2
    return Number.parseFloat(getComputedStyle(stage).top) + picture.height + row.height / 2
  }

  function rowByProgress(box: DOMRect): number {
    const progress = clamp(-box.top / (box.height - pin.offsetHeight))
    const overflow = Math.max(0, side.offsetHeight - pin.offsetHeight)
    side.style.transform = `translateY(${-progress * overflow}px)`
    return Math.min(rows.length - 1, Math.floor(progress * rows.length))
  }

  function rowByReadingLine(): number {
    side.style.transform = ''
    const line = readingLine()
    const distances = rows.map((row) => Math.abs(middleOf(row) - line))
    return distances.indexOf(Math.min(...distances))
  }

  function read() {
    frame = 0
    const box = section.getBoundingClientRect()
    const pinned = isPinned()
    const index = pinned ? rowByProgress(box) : rowByReadingLine()
    const isOnScreen = box.top < innerHeight && box.bottom > 0
    // Resizing alone moves nobody through the list, so it must not change the row.
    if ((pinned || scrolled) && isOnScreen && performance.now() > heldUntil) onRow(index)
    scrolled = false
  }

  const scheduleRead = () => {
    frame ||= requestAnimationFrame(read)
  }

  function goTo(index: number) {
    const row = rows[index]
    if (!row) return
    onRow(index)
    heldUntil = performance.now() + HOLD_MS
    const box = section.getBoundingClientRect()
    const distance = isPinned()
      ? box.top + ((index + 0.5) / rows.length) * (box.height - pin.offsetHeight)
      : middleOf(row) - readingLine()
    scrollBy({ top: distance })
  }

  addEventListener(
    'scroll',
    () => {
      scrolled = true
      scheduleRead()
    },
    { passive: true, signal },
  )
  addEventListener('resize', scheduleRead, { signal })

  // A row reached with the Tab key may be outside the pinned window.
  rows.forEach((row, index) => {
    row.addEventListener(
      'focusin',
      ({ target }) => {
        if (target instanceof Element && target.matches(':focus-visible')) goTo(index)
      },
      { signal },
    )
  })

  return {
    goTo,
    stop: () => {
      listeners.abort()
      cancelAnimationFrame(frame)
    },
  }
}
