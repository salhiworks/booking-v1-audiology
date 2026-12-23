import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { soundLine } from '@/lib/soundLine'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

// The sound line of the first screen again, turned around: the page ends quietly.
const FALL = `${soundLine(-0.05, 1.05, (x, level) => [(1 - x) * 1000, 100 - level])}L-60 101L1060 101Z`

export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  const shown = name || SITE.fallbackName
  return (
    <footer className="footer">
      <svg className="footer-fall" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={FALL} />
      </svg>
      <div className="footer-fill">
        <div className="wrap footer-in">
          <div className="footer-name">
            <BrandMark className="h-12 w-12 shrink-0" />
            <p className="text-balance break-words">{shown}</p>
          </div>
          <div>
            {email && (
              <a href={`mailto:${email}`} className="footer-link break-all">
                {email}
              </a>
            )}
            {phone && (
              <a href={telHref(phone)} className="footer-link tnum">
                {phone}
              </a>
            )}
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="footer-link break-words">
                {address}
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            )}
          </div>
          <ul className="footer-hours">
            {groups.map((g) => (
              <li key={g.label}>
                <span>{g.label}</span>
                <span className="tnum">{g.hours}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="wrap footer-end">
          <p>
            © {new Date().getFullYear()} {shown}
          </p>
          <Link to="/admin" className="footer-link">
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
