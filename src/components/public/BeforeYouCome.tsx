import { inWords } from '@/data/sounds'
import { HourRing } from './HourRing'

/**
 * What happens at a full hearing test and how long each part takes. Plain, honest, easy for the owner to edit
 * here: change a step or its minutes and the ring redraws itself. `quiet` draws that part as a thin line.
 */
const STEPS: { title: string; body: string; minutes: number; quiet?: boolean; talk?: boolean }[] = [
  { title: 'Check in', body: 'Tell us how you like us to talk with you: face to face, a little slower, or in writing.', minutes: 5 },
  { title: 'Talk about where hearing is hard', body: 'At work, on the phone, at the dinner table. Someone who knows you well is welcome to join in.', minutes: 15, talk: true },
  { title: 'The hearing test', body: 'You sit in a quiet booth and let us know each time you hear a sound.', minutes: 25, quiet: true },
  { title: 'The results, together', body: 'We go through what we found in plain words, with time for your questions.', minutes: 15 },
]

export function BeforeYouCome({ marked }: { marked: string[] }) {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-20 bg-paper">
      <div className="wrap section day">
        <div>
          <h2 id="before-title" className="section-title">
            On the day
          </h2>
          <p className="section-lead">What happens at a full hearing test, and how long each part takes.</p>
        </div>
        <div>
          <HourRing parts={STEPS} className="day-ring" />
          {STEPS.some((s) => s.quiet) && <p className="day-key">The thin line is the quiet part.</p>}
        </div>
        <ol className="day-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="day-step">
              <span className="day-no tnum" aria-hidden="true">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="day-title">{s.title}</h3>
                <p className="mt-1.5 text-pretty text-ink-muted">{s.body}</p>
                {s.talk && marked.length > 0 && <p className="mt-2 font-semibold text-link">You marked {inWords(marked)}.</p>}
              </div>
              <p className="day-min tnum">{s.minutes} min</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
