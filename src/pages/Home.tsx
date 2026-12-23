import { useCallback, useEffect, useState } from 'react'
import { BusinessProvider, useBusinessIdentity } from '@/hooks/useBusiness'
import { BookingIntentProvider } from '@/hooks/useBookingIntent'
import { SiteHeader } from '@/components/public/SiteHeader'
import { Hero } from '@/components/public/Hero'
import { Services } from '@/components/public/Services'
import { BeforeYouCome } from '@/components/public/BeforeYouCome'
import { Contact } from '@/components/public/Contact'
import { Location } from '@/components/public/Location'
import { Booking } from '@/components/public/Booking'
import { Footer } from '@/components/public/Footer'
import { SITE } from '@/config'

function DocumentTitle() {
  const { name } = useBusinessIdentity()
  useEffect(() => {
    document.title = `${name || SITE.fallbackName} — Book an appointment`
  }, [name])
  return null
}

export default function Home() {
  // The sounds a visitor marks on the chart. They live on this page only: never saved, never sent.
  const [marked, setMarked] = useState<string[]>([])
  const toggle = useCallback((id: string) => setMarked((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id])), [])
  return (
    <BusinessProvider>
      <BookingIntentProvider>
        <DocumentTitle />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink focus:shadow-lift"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero marked={marked} onToggle={toggle} />
          <Services />
          <BeforeYouCome marked={marked} />
          <Contact />
          <Booking />
          <Location />
        </main>
        <Footer />
      </BookingIntentProvider>
    </BusinessProvider>
  )
}
