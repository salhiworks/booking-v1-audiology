/** The mark: three concentric quarter arcs, from thin to thick, like quiet to loud. Decorative: the name beside it is the label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor">
        <path d="M27.5 37A9.5 9.5 0 0 1 37 27.5" strokeWidth="8" />
        <path d="M16.5 37A20.5 20.5 0 0 1 37 16.5" strokeWidth="5.5" />
        <path d="M5.5 37A31.5 31.5 0 0 1 37 5.5" strokeWidth="3" />
      </g>
    </svg>
  )
}
