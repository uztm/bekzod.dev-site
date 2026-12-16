import { useCallback, useEffect, useRef, useState } from 'react'
import { followRows, type RowFollower } from './row-follower'

/** The row the page is scrolled to, and a way to go to another one. */
export function useActiveRow() {
  const section = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const side = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const follower = useRef<RowFollower>(null)
  const [activeRow, setActiveRow] = useState(0)

  useEffect(() => {
    if (!section.current || !pin.current || !side.current || !stage.current || !list.current) return undefined
    const current = followRows(
      {
        section: section.current,
        pin: pin.current,
        side: side.current,
        stage: stage.current,
        list: list.current,
      },
      setActiveRow,
    )
    follower.current = current
    return current.stop
  }, [])

  const goToRow = useCallback((index: number) => follower.current?.goTo(index), [])

  return { refs: { section, pin, side, stage, list }, activeRow, goToRow }
}
