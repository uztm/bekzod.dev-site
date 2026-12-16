import type { ReactNode } from 'react'
import type { PillId } from '../i18n/copy'

const DRAWINGS: Readonly<Record<PillId, ReactNode>> = {
  bank: (
    <>
      <path d="M4 10h16M6 10v7M10 10v7M14 10v7M18 10v7M4 20h16" />
      <path d="M12 4 4 8h16z" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.5" />
      <path d="M11 18h2" />
    </>
  ),
  gov: (
    <>
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  mentor: (
    <>
      <path d="m12 5 10 5-10 5L2 10z" />
      <path d="M6 12v5c3 2.5 9 2.5 12 0v-5" />
    </>
  ),
}

export function PillIcon({ id }: { id: PillId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {DRAWINGS[id]}
    </svg>
  )
}
