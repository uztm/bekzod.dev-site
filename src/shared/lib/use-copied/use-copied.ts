import { useCallback, useEffect, useRef, useState } from 'react'

const SHOWN_FOR_MS = 2500

/** Copies a text and remembers for a moment which one it was, so a button can say so. */
export function useCopied() {
  const [copied, setCopied] = useState<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // The clipboard can be blocked. Everything that can be copied is also on the page as text.
      return
    }
    setCopied(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(null), SHOWN_FOR_MS)
  }, [])

  return { copied, copy } as const
}
