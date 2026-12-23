import { Check } from 'lucide-react'
import { SOUNDS } from '@/data/sounds'
import { climbAt, levelAt, soundLine } from '@/lib/soundLine'

const n = SOUNDS.length

// Wide screens: quiet on the left, loud on the right, 100 decibels tall. The shape runs past both ends.
const across = (x: number, level: number): [number, number] => [x * 1000, 100 - level]
const HILL = `${soundLine(-2.5, 3.5, across)}L3500 101L-2500 101Z`
// A marked slice starts just under the edge, so the heather shape itself stays visible as the line above it.
const EDGE = 1.1
const slice = (i: number) => {
  const [a, b] = [i / n, (i + 1) / n]
  const top = soundLine(a, b, (x, level) => [x * 1000, 100 - level + EDGE])
  return { box: `${a * 1000} 0 ${1000 / n} 100`, area: `${top}L${b * 1000} 101L${a * 1000} 101Z` }
}

// Phones: the same line turned on its side. Quiet at the top, loud at the bottom, growing from the right edge.
const REACH = 0.47
const down = (x: number, level: number): [number, number] => [100 - level * REACH, x * 100]
const row = (i: number) => {
  const [a, b] = [i / n, (i + 1) / n]
  const edge = soundLine(a, b, (x, level) => [100 - level * REACH + EDGE, x * 100])
  return { box: `0 ${a * 100} 100 ${100 / n}`, area: `${edge}L101 ${b * 100}L101 ${a * 100}Z` }
}
// Above the first row the shape thins out to nothing.
const [TOP] = down(0, levelAt(0))
const LEAN = (climbAt(0) * REACH) / 100
const HANG = `M101 -36C100 -26 ${(TOP + LEAN * 12).toFixed(1)} -12 ${TOP.toFixed(1)} 0${soundLine(0, 1, down).replace(/^M[^C]+/, '')}L101 100Z`
const SHAPES = SOUNDS.map((_, i) => ({ across: slice(i), down: row(i) }))

/**
 * Everyday sounds from quiet to loud, on one rising line. Each sound is a real toggle button; the visitor
 * marks the ones that are hard. Nothing is scored, saved or sent. The sounds are listed in src/data/sounds.ts.
 */
export function SoundChart({ marked, onToggle, labelledBy, describedBy }: { marked: string[]; onToggle: (id: string) => void; labelledBy: string; describedBy: string }) {
  return (
    <div className="sounds" role="group" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      <svg className="sounds-hill is-across" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={HILL} />
      </svg>
      <svg className="sounds-hill is-down" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={HANG} />
      </svg>
      {SOUNDS.map((s, i) => {
        const on = marked.includes(s.id)
        const shape = SHAPES[i]
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(s.id)}
            className={`sound ${on ? 'is-on' : ''}`}
            style={{ '--level': s.decibels, '--reach': `${s.decibels * REACH}%`, '--climb': climbAt((i + 0.5) / n) } as React.CSSProperties}
          >
            <svg className="sound-shape is-across" viewBox={shape.across.box} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="sound-area" d={shape.across.area} />
            </svg>
            <svg className="sound-shape is-down" viewBox={shape.down.box} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="sound-area" d={shape.down.area} />
            </svg>
            <span className="sound-name">{s.label}</span>
            <span className="sound-point" aria-hidden="true">
              {on && <Check size={18} strokeWidth={3.25} />}
            </span>
            <span className="sound-level tnum">
              {s.decibels} <span className="sound-unit">decibels</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
