import { useCallback, useEffect, useState } from 'react'
import { townMinutes } from '../lib/town-time'

const REFRESH_MS = 20_000

const readClock = () => townMinutes(new Date())

/** Follows the real time in the town until the visitor picks another one. */
export function useTownClock() {
  const [now, setNow] = useState(readClock)
  const [picked, setPicked] = useState<number | null>(null)

  useEffect(() => {
    const timer = setInterval(() => setNow(readClock()), REFRESH_MS)
    return () => clearInterval(timer)
  }, [])

  const followNow = useCallback(() => {
    setNow(readClock())
    setPicked(null)
  }, [])

  return { minutes: picked ?? now, isFollowing: picked === null, pickTime: setPicked, followNow }
}
