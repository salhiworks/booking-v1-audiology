/**
 * The everyday sounds on the first screen, from quiet to loud. Levels are approximate, in decibels.
 * `label` is the name on the chart; `said` is the same sound inside a sentence.
 */
export interface Sound {
  id: string
  label: string
  said: string
  decibels: number
}

export const SOUNDS: Sound[] = [
  { id: 'leaves', label: 'Leaves rustling', said: 'leaves rustling', decibels: 20 },
  { id: 'whisper', label: 'A whisper', said: 'a whisper', decibels: 30 },
  { id: 'conversation', label: 'Conversation', said: 'conversation', decibels: 60 },
  { id: 'traffic', label: 'City traffic', said: 'city traffic', decibels: 80 },
  { id: 'mower', label: 'A lawn mower', said: 'a lawn mower', decibels: 90 },
]

/** "a whisper, conversation and city traffic" */
export function inWords(ids: string[]): string {
  const list = SOUNDS.filter((s) => ids.includes(s.id)).map((s) => s.said)
  return list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`
}
