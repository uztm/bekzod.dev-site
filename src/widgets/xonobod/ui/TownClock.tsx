import { useRef } from 'react'
import { formatClock, MINUTES_IN_DAY } from '../lib/town-time'
import styles from './TownClock.module.css'

interface TownClockProps {
  readonly label: string
  readonly nowLabel: string
  readonly minutes: number
  readonly isFollowing: boolean
  readonly onPick: (minutes: number) => void
  readonly onNow: () => void
}

export function TownClock({ label, nowLabel, minutes, isFollowing, onPick, onNow }: TownClockProps) {
  const range = useRef<HTMLInputElement>(null)
  const time = formatClock(minutes)

  return (
    <div className={styles.clock}>
      <label htmlFor="town-time">{label}</label>
      <output htmlFor="town-time">{time}</output>
      <input
        id="town-time"
        ref={range}
        type="range"
        min="0"
        max={MINUTES_IN_DAY - 1}
        step="5"
        value={minutes}
        aria-valuetext={time}
        onChange={(event) => onPick(event.currentTarget.valueAsNumber)}
      />
      {!isFollowing && (
        <button
          type="button"
          onClick={() => {
            onNow()
            // This button is about to disappear, so the focus moves to the slider.
            range.current?.focus()
          }}
        >
          {nowLabel}
        </button>
      )}
    </div>
  )
}
