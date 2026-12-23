import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { inWords } from '@/data/sounds'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { ServiceName } from '@/components/ServiceName'
import { SoundChart } from './SoundChart'

/** Two equal ways in (book or write), then the everyday sounds from quiet to loud. */
export function Hero({ marked, onToggle }: { marked: string[]; onToggle: (id: string) => void }) {
  const { setup, services } = useBusiness()
  const { email, phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const loading = setup === 'loading'
  // The appointment a new patient starts with is always first in the list (see useBusiness).
  const start = services[0] ?? null
  const fee = start ? formatFee(start.price) : null

  return (
    <section id="top" aria-labelledby="hero-title" className="hero scroll-mt-24">
      <div className="wrap">
        <h1 id="hero-title" className="hero-title">
          <span className="block text-balance">Missing parts of conversations?</span> <span className="block text-balance">Start with a hearing test.</span>
        </h1>
        <p className="hero-lead">Book for yourself or for someone in your family. No phone call needed.</p>
        <div className="hero-ways">
          <a
            href="#book"
            onClick={(e) => {
              const book = document.getElementById('book')
              if (!book) return
              e.preventDefault()
              scrollThenFocus(book, document.getElementById('book-title'))
            }}
            className="btn-primary btn-large"
          >
            Book an appointment
          </a>
          {email ? (
            <a href={`mailto:${email}`} className="btn-outline btn-large">
              Email the clinic
            </a>
          ) : phone ? (
            <a href={telHref(phone)} className="btn-outline btn-large tnum">
              Call {phone}
            </a>
          ) : (
            loading && <span className="skeleton btn-large" aria-hidden="true" />
          )}
        </div>

        <h2 id="sounds-title" className="sounds-title">
          From quiet to loud, which sounds are hard for you?
        </h2>
        <SoundChart marked={marked} onToggle={onToggle} labelledBy="sounds-title" describedBy="sounds-note" />
      </div>

      <div className="sounds-base">
        <div className="wrap sounds-base-in">
          <div className="sounds-say">
            <p role="status" className="sounds-answer">
              {marked.length
                ? `You marked ${inWords(marked)}. Tell us about ${marked.length > 1 ? 'them' : 'it'} on the day.`
                : 'Mark any that are hard to hear, or too loud.'}
            </p>
            <p id="sounds-note">This is not a hearing test. Your marks stay on this page.</p>
          </div>
          {start ? (
            <div className="sounds-start">
              <p>
                <span className="sounds-start-name">
                  <ServiceName name={start.name} />
                </span>
                <span className="tnum block">
                  {start.duration_minutes} min{fee && ` · ${fee}`}
                </span>
              </p>
              <button type="button" onClick={() => requestBooking({ serviceId: start.id })} className="btn-onfill">
                Book this<span className="sr-only">: {start.name}</span>
              </button>
            </div>
          ) : (
            loading && <div className="sounds-start" aria-hidden="true" />
          )}
        </div>
      </div>
    </section>
  )
}
