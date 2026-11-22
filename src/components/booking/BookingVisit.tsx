import { Clock3, Lightbulb, Instagram, MapPin, Navigation, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { SITE_INFO } from "@/constants/site";
import { SiteAddress } from "@/components/layout/SiteAddress";

const VISIT_TIPS = [
  { icon: Clock3, text: "Arrive a few minutes early so you can settle in." },
  { icon: Sparkles, text: "Bring inspiration if you have a specific design in mind." },
  { icon: Lightbulb, text: "Need help choosing? Call us and our team can guide you." },
] as const;

export function BookingVisit() {
  return (
    <section className="section-space border-t border-primary/15 bg-surface-secondary">
      <div className="site-container grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div className="border border-primary/35 bg-surface p-7 shadow-soft sm:p-10">
          <p className="eyebrow text-primary">Before Your Visit</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl">A little planning goes a long way.</h2>
          <ul className="mt-8 space-y-6">
            {VISIT_TIPS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4 text-sm leading-6 text-muted sm:text-base">
                <span className="contact-icon"><Icon size={18} aria-hidden="true" /></span>
                <span className="pt-2">{text}</span>
              </li>
            ))}
          </ul>
          <Link href="/services" className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline decoration-primary/35 transition hover:decoration-primary">
            Review Services &amp; Pricing
          </Link>
        </div>

        <div className="border border-primary/35 bg-surface p-7 shadow-soft sm:p-10 lg:p-12">
          <p className="eyebrow text-primary">Visit Shining Nails & Lash</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">Everything you need for your visit.</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-4">
              <span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span>
              <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Address</p><p className="mt-2 text-sm leading-6 text-muted"><SiteAddress className="transition hover:text-primary" /></p></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
              <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Phone</p><a href={SITE_INFO.phoneHref} className="mt-2 block text-sm text-muted transition hover:text-primary">{SITE_INFO.phone}</a></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Instagram size={18} aria-hidden="true" /></span>
              <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Instagram</p><a href={SITE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all text-sm text-muted transition hover:text-primary">@{SITE_INFO.instagramHandle}</a></div>
            </div>
            <div className="flex gap-4">
              <span className="contact-icon"><Clock3 size={18} aria-hidden="true" /></span>
              <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Hours</p><dl className="mt-2 space-y-2 text-sm leading-6 text-muted">{SITE_INFO.hours.map((hours) => <div key={hours.days}><dt className="font-medium text-ink">{hours.days}</dt><dd>{hours.time}</dd></div>)}</dl></div>
            </div>
          </div>
          <div className="mt-9 flex flex-col gap-3 min-[430px]:flex-row">
            <a href={SITE_INFO.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-accent-soft to-primary px-6 text-sm font-semibold uppercase tracking-[0.1em] text-ink transition hover:from-primary hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              <Navigation size={17} aria-hidden="true" /> Get Directions
            </a>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-sm border border-primary px-6 text-sm font-semibold uppercase tracking-[0.1em] text-primary transition hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
