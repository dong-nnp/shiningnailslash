import { Clock3, Instagram, MapPin, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import { SiteAddress } from "@/components/layout/SiteAddress";

export function VisitSection() {
  return (
    <section className="section-space bg-surface-secondary">
      <div className="site-container grid overflow-hidden rounded-sm border border-primary/40 bg-surface shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-[420px] lg:min-h-[660px]">
          <Image
            src="/images/home/visit.webp"
            alt="Nail technician shaping a guest’s nails"
            fill
            sizes="(max-width: 1023px) 94vw, 52vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-footer/30 to-transparent" />
          <a
            href={SITE_INFO.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-6 left-6 inline-flex min-h-12 items-center gap-2 rounded-sm bg-gradient-to-b from-accent-soft to-accent px-5 text-sm font-semibold uppercase tracking-[0.08em] text-ink shadow-md transition hover:from-accent hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Navigation size={17} aria-hidden="true" /> Get Directions
          </a>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-16">
          <p className="eyebrow text-primary">Visit Shining Nails & Lash</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">Come in. Settle down. Leave refreshed.</h2>
          <div className="mt-8 space-y-5">
            <div className="flex gap-4">
              <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
              <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Address</p><p className="mt-1 text-sm leading-6 text-muted"><SiteAddress className="transition hover:text-primary" /></p></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
              <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Phone</p><a href={SITE_INFO.phoneHref} className="mt-1 block text-sm text-muted transition hover:text-primary">{SITE_INFO.phone}</a></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Instagram size={18} aria-hidden="true" /></span>
              <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Instagram</p><a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-sm text-muted transition hover:text-primary">@{SITE_INFO.instagramHandle}</a></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Clock3 size={18} aria-hidden="true" /></span>
              <div className="w-full">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Business Hours</p>
                <dl className="mt-2 space-y-2 text-sm text-muted">
                  {SITE_INFO.hours.map((hours) => (
                    <div key={hours.days} className="flex flex-col justify-between gap-1 border-b border-border pb-2 min-[430px]:flex-row">
                      <dt>{hours.days}</dt><dd className="font-medium text-ink">{hours.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <Link href="/contact" className="mt-8 inline-flex min-h-12 w-fit items-center rounded-sm border border-primary px-6 text-sm font-semibold uppercase tracking-[0.08em] text-primary transition hover:bg-primary hover:text-white">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
