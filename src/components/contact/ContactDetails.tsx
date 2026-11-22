import { Clock3, ExternalLink, Facebook, MapPin, Navigation, Phone } from "lucide-react";
import { SITE_INFO } from "@/constants/site";
import { SiteAddress } from "@/components/layout/SiteAddress";

const actionLinkClass =
  "group mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

export function ContactDetails() {
  return (
    <section className="section-space bg-surface-secondary">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="border border-primary/35 bg-surface p-7 shadow-soft sm:p-10 lg:p-12">
            <p className="eyebrow text-primary">Let&apos;s Connect</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">Contact information.</h2>
            <p className="mt-4 text-base leading-7 text-muted">Reach us directly or stop by our salon on Capitol Trail.</p>

            <div className="mt-8 divide-y divide-border border-y border-border">
              <div className="flex gap-4 py-6">
                <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Visit Us</h3>
                  <address className="mt-2 text-sm not-italic leading-6 text-muted"><SiteAddress className="transition hover:text-primary" /></address>
                  <a href={SITE_INFO.directionsUrl} target="_blank" rel="noopener noreferrer" className={actionLinkClass}>
                    Get Directions <ExternalLink size={14} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Call Us</h3>
                  <a href={SITE_INFO.phoneHref} className="mt-2 block text-sm leading-6 text-muted transition hover:text-primary">{SITE_INFO.phone}</a>
                  <a href={SITE_INFO.phoneHref} className={actionLinkClass}>Call Now <span aria-hidden="true">→</span></a>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <span className="contact-icon"><Facebook size={18} aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Social Media</h3>
                  <div className="flex flex-wrap gap-x-5">
                    <a href={SITE_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className={actionLinkClass}>Facebook <ExternalLink size={14} aria-hidden="true" /></a>
                    <a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className={actionLinkClass}>Instagram <ExternalLink size={14} aria-hidden="true" /></a>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 py-6">
                <span className="contact-icon"><Clock3 size={18} aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Business Hours</h3>
                  <dl className="mt-3 space-y-3 text-sm text-muted">
                    {SITE_INFO.hours.map((hours) => (
                      <div key={hours.days} className="flex flex-col justify-between gap-1 min-[430px]:flex-row min-[430px]:gap-4">
                        <dt>{hours.days}</dt>
                        <dd className="font-medium tabular-nums text-ink">{hours.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden border border-primary/35 bg-surface shadow-soft">
            <div className="p-7 sm:p-10 lg:px-12 lg:py-10">
              <p className="eyebrow text-primary">Visit Shining Nails & Lash</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">Come see us in Newark.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                Visit Shining Nails & Lash on Capitol Trail for professional nail and beauty services in a welcoming salon environment.
              </p>
            </div>
            <div className="h-[320px] border-y border-primary/25 bg-surface-secondary sm:h-[380px] lg:h-[440px]">
              <iframe
                src={SITE_INFO.mapEmbedUrl}
                title="Shining Nails & Lash location in Newark, Delaware"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <address className="text-sm not-italic leading-6 text-muted"><SiteAddress className="transition hover:text-primary" /></address>
              <a href={SITE_INFO.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-accent-soft to-primary px-6 text-sm font-semibold uppercase tracking-[0.1em] text-ink transition hover:from-primary hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                <Navigation size={17} aria-hidden="true" /> Get Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-7 border border-primary/35 bg-footer p-7 text-background shadow-soft sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-accent">Send Us a Message</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">Have a question? We&apos;re here to help.</h2>
            <p className="mt-3 text-sm leading-7 text-background/70">Questions about services, availability, or your next visit? Reach our team by phone or send a message on Facebook.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 min-[430px]:flex-row">
            <a href={SITE_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-surface px-6 text-sm font-semibold uppercase tracking-[0.1em] text-primary transition hover:bg-accent-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <Facebook size={17} aria-hidden="true" /> Facebook
            </a>
            <a href={SITE_INFO.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-accent px-6 text-sm font-semibold uppercase tracking-[0.1em] text-accent transition hover:bg-accent hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              <Phone size={17} aria-hidden="true" /> Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
