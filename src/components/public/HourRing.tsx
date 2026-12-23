/** One part of the appointment on the ring. */
export interface RingPart {
  minutes: number
  /** Drawn thin: the part where nobody talks. */
  quiet?: boolean
}

const C = 200
const R = 158
const point = (minute: number, whole: number, r = R): [number, number] => {
  const a = (minute / whole) * 2 * Math.PI
  return [C + r * Math.sin(a), C - r * Math.cos(a)]
}

/** The appointment drawn like a clock face: every part is as long as it takes, starting at the top. */
export function HourRing({ parts, className = '' }: { parts: RingPart[]; className?: string }) {
  const total = parts.reduce((sum, p) => sum + p.minutes, 0)
  const whole = Math.max(60, total)
  const gap = whole / 150
  let from = 0
  return (
    <svg viewBox="17 17 366 366" className={className} aria-hidden="true" focusable="false">
      {parts.map((p, i) => {
        const [a, b] = [from + gap / 2, from + p.minutes - gap / 2]
        const [x1, y1] = point(a, whole)
        const [x2, y2] = point(b, whole)
        const [cx, cy] = point(from + p.minutes / 2, whole)
        from += p.minutes
        return (
          <g key={i}>
            <path d={`M${x1} ${y1}A${R} ${R} 0 ${(b - a) / whole > 0.5 ? 1 : 0} 1 ${x2} ${y2}`} className="ring-part" strokeWidth={p.quiet ? 7 : 44} />
            <circle cx={cx} cy={cy} r={p.quiet ? 23 : 17} className={p.quiet ? 'ring-dot is-quiet' : 'ring-dot'} />
            <text x={cx} y={cy} className="ring-no" dy="0.35em">
              {i + 1}
            </text>
          </g>
        )
      })}
      <text x={C} y={C + 12} className="ring-total">
        {total}
      </text>
      <text x={C} y={C + 48} className="ring-unit">
        minutes in all
      </text>
    </svg>
  )
}
