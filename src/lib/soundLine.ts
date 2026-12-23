import { SOUNDS } from '@/data/sounds'

/**
 * The rising line of the sound chart. Each sound has one column of equal width; the line passes through
 * its level in the middle of that column and never dips between two sounds. Positions along the line run
 * from 0 (left edge of the first column) to 1 (right edge of the last); it continues past both, so the
 * shape reaches the edges of any screen.
 */
const n = SOUNDS.length
const first = SOUNDS[0].decibels
const last = SOUNDS[n - 1].decibels
const X = [-3, -0.4, ...SOUNDS.map((_, i) => (i + 0.5) / n), 1.4, 4]
const Y = [first - 6, first - 5, ...SOUNDS.map((s) => s.decibels), last + 6, last + 7]

// Slopes: the average climb around each point, held back where the line could otherwise dip.
const d = X.slice(1).map((x, i) => (Y[i + 1] - Y[i]) / (x - X[i]))
const m = X.map((_, i) => {
  if (i === 0) return d[0]
  if (i === X.length - 1) return d[i - 1]
  return Math.max(0, Math.min((Y[i + 1] - Y[i - 1]) / (X[i + 1] - X[i - 1]), 3 * d[i - 1], 3 * d[i]))
})

function at(x: number): [level: number, slope: number] {
  let i = X.findIndex((v) => v >= x) - 1
  if (i < 0) i = 0
  const h = X[i + 1] - X[i]
  const t = (x - X[i]) / h
  const [a, b, p, q] = [Y[i], Y[i + 1], m[i] * h, m[i + 1] * h]
  const level = a * (1 + 2 * t) * (1 - t) ** 2 + p * t * (1 - t) ** 2 + b * t * t * (3 - 2 * t) + q * t * t * (t - 1)
  const slope = (6 * t * t - 6 * t) * a + (3 * t * t - 4 * t + 1) * p + (6 * t - 6 * t * t) * b + (3 * t * t - 2 * t) * q
  return [level, slope / h]
}

/** The level, in decibels, at a position along the line. */
export const levelAt = (x: number) => at(x)[0]
/** How steeply the line climbs there, in decibels across the whole width. */
export const climbAt = (x: number) => at(x)[1]

/** The line from one position to another as cubic curves. `to2d` turns (position, level) into drawing units. */
export function soundLine(from: number, to: number, to2d: (x: number, level: number) => [number, number]) {
  const stops = [from, ...X.filter((x) => x > from && x < to), to]
  const pt = (x: number, y: number) => to2d(x, y).map((v) => v.toFixed(1)).join(' ')
  let path = `M${pt(from, at(from)[0])}`
  for (let i = 1; i < stops.length; i++) {
    const [a, b] = [stops[i - 1], stops[i]]
    const third = (b - a) / 3
    const [ya, sa] = at(a)
    const [yb, sb] = at(b)
    path += `C${pt(a + third, ya + sa * third)} ${pt(b - third, yb - sb * third)} ${pt(b, yb)}`
  }
  return path
}
