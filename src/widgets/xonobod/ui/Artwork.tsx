interface ArtworkProps {
  /** Markup of one of our own drawings, imported with ?raw. Never pass anything a visitor typed. */
  readonly svg: string
  readonly className?: string | undefined
}

/** Puts a drawing into the page itself, so CSS and scripts can reach its parts. */
export function Artwork({ svg, className }: ArtworkProps) {
  // oxlint-disable-next-line react/no-danger -- see the note on the prop
  return <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />
}
