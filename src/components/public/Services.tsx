import { Mail, Phone } from 'lucide-react'
import { START_HERE, useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'

/** Large, well-spaced rows. Minutes and price keep to one fixed column, so they compare at a glance. */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone, email } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20">
      <div className="wrap section">
        <h2 id="services-title" className="section-title">
          Appointments and prices
        </h2>
        {setup === 'loading' ? (
          <div className="mt-10 space-y-4 lg:mt-14" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the appointments…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="skeleton h-28" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-8 max-w-xl">
            <p>{setup !== 'ready' ? 'The list of appointments will appear here soon.' : 'No appointments are open for online booking right now.'}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {email && (
                <a href={`mailto:${email}`} className="btn-outline">
                  <Mail size={19} aria-hidden="true" /> Email the clinic
                </a>
              )}
              {phone && (
                <a href={telHref(phone)} className="btn-outline tnum">
                  <Phone size={18} aria-hidden="true" /> Call {phone}
                </a>
              )}
            </div>
          </div>
        ) : (
          <ul className="visits">
            {services.map((s) => (
              <li key={s.id} className="visit">
                <div className="visit-text">
                  <h3 className="visit-name">
                    <ServiceName name={s.name} />
                  </h3>
                  {s.description && <p className="visit-about">{s.description}</p>}
                  {s.name === START_HERE && services.length > 1 && <p className="visit-start">Not sure which to choose? Start here.</p>}
                </div>
                <p className="visit-facts tnum">
                  <span>{s.duration_minutes} min</span>
                  <span>{formatFee(s.price) ?? <span className="visit-ask">Ask for the price</span>}</span>
                </p>
                <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-outline visit-book" aria-label={`Book ${s.name}`}>
                  Book
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
