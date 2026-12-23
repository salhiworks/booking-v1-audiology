import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { images } from '@/data/images'
import { mapsHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'

/** Hours, closures and address from the dashboard, with the urgent notice right beside the hours. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address } = useBusinessIdentity()
  const photo = images.table
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-20">
      <div className="wrap section where">
        <div className="where-hours">
          <h2 id="location-title" className="section-title">
            Hours and location
          </h2>
          {loading ? (
            <div className="mt-10 space-y-2" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="skeleton h-14" />
              ))}
            </div>
          ) : !known ? (
            <p className="mt-8 text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="week">
              <caption className="sr-only">Opening hours, Monday to Sunday, in the clinic’s local time</caption>
              <tbody>
                {days.map((d) => (
                  <tr key={d.dow} className={`${d.isToday ? 'is-today' : ''} ${d.open ? '' : 'is-closed'}`}>
                    <th scope="row">
                      {d.name}
                      {d.isToday && <span className="week-today">Today</span>}
                    </th>
                    <td className="tnum">{d.open ? `${d.opens} – ${d.closes}` : 'Closed'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && closures.length > 0 && (
            <div className="mt-8">
              <h3 className="text-title font-semibold">Also closed</h3>
              <ul className="mt-2">
                {closures.map((b) => (
                  <li key={b.id} className="flex flex-wrap justify-between gap-x-6 py-1.5">
                    <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                    {b.reason && <span className="text-ink-muted">{b.reason}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="where-side">
          <div className="urgent">
            <h3>Sudden hearing loss?</h3>
            <p>See a doctor or go to urgent care right away. Please don’t wait for an appointment here.</p>
          </div>
          {address && (
            <div className="where-address">
              <p className="break-words">{address}</p>
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link inline-flex min-h-[48px] items-center">
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </div>
          )}
          <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 1024px) 36rem, 100vw" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" className="where-photo" />
        </div>
      </div>
    </section>
  )
}
