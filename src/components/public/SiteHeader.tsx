import { useEffect, useId, useState } from 'react'
import { Mail, Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Appointments' },
  { href: '#before', label: 'On the day' },
  { href: '#contact', label: 'Contact' },
  { href: '#location', label: 'Hours and location' },
]

export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone, email } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      <div className="wrap flex min-h-[68px] items-center justify-between gap-3 py-2 lg:min-h-[76px]">
        {/* The full business name, never cut off: it wraps to a second line on the narrowest phones. */}
        <a href="#top" className="flex min-h-[48px] min-w-0 items-center gap-3">
          <BrandMark className="h-9 w-9 shrink-0 text-primary lg:h-10 lg:w-10" />
          <span className="site-name">
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 whitespace-nowrap xl:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="site-link">
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-4">
            Book an appointment
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 xl:hidden">
          {/* Writing comes first here: a phone call can be the hard part. */}
          {email ? (
            <a href={`mailto:${email}`} className="btn-quiet h-12 w-12 !min-h-[48px] !px-0 sm:hidden">
              <Mail size={24} aria-hidden="true" />
              <span className="sr-only">Email {email}</span>
            </a>
          ) : phone ? (
            <a href={telHref(phone)} className="btn-quiet h-12 w-12 !min-h-[48px] !px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={22} aria-hidden="true" />
            </a>
          ) : null}
          <a href="#book" className="btn-primary hidden whitespace-nowrap sm:inline-flex">
            Book an appointment
          </a>
          <button
            type="button"
            className="btn-quiet h-12 w-12 !min-h-[48px] !px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page xl:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[60px] items-center border-b border-line text-lead text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary btn-large mb-2 mt-5 w-full">
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
