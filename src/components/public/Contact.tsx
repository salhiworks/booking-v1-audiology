import { useBusinessIdentity } from '@/hooks/useBusiness'
import { images } from '@/data/images'
import { telHref } from '@/lib/links'

/** Phone calls can be hard to follow, so writing is offered first and as an equal. */
export function Contact() {
  const { email, phone } = useBusinessIdentity()
  const photo = images.talking
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact scroll-mt-20">
      <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 1024px) 60vw, 100vw" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" className="contact-photo" />
      <div className="contact-text">
        <h2 id="contact-title" className="section-title">
          You don’t have to call
        </h2>
        <p className="section-lead">Phone calls are tiring when words go missing. Book online, or write to the clinic and say how you would like a reply.</p>
        {(email || phone) && (
          <dl className="contact-list">
            {email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${email}`} className="link contact-link break-all">
                    {email}
                  </a>
                </dd>
              </div>
            )}
            {phone && (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={telHref(phone)} className="link contact-link tnum" aria-label={`Call ${phone}`}>
                    {phone}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </section>
  )
}
