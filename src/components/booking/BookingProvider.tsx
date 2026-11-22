import { CalendarDays, Phone } from "lucide-react";
import { SITE_INFO } from "@/constants/site";

const STEPS = [
  "Review the service menu",
  "Choose your service and preferred time",
  "Call the salon to check availability and book",
] as const;

export function BookingProvider() {
  return (
    <section id="book-online" className="scroll-mt-28 bg-surface-secondary py-16 md:py-20 lg:py-24">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-sm border border-primary/40 bg-surface shadow-soft lg:grid-cols-[1.12fr_0.88fr]">
          <div className="p-7 sm:p-10 lg:p-14 xl:p-16">
            <p className="eyebrow text-primary">Book Your Appointment</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Choose a time that works for you.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              Call Shining Nails & Lash to book your appointment and check available times.
            </p>

            <ol className="mt-9 space-y-4">
              {STEPS.map((step, index) => (
                <li key={step} className="flex items-center gap-4 text-sm leading-6 text-ink sm:text-base">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary/35 bg-accent-soft text-xs font-bold text-primary-hover">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-col gap-3 min-[430px]:flex-row">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-gradient-to-b from-accent-soft to-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-ink transition hover:from-primary hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Phone size={17} aria-hidden="true" /> Call to Book
              </a>
            </div>
          </div>

          <aside className="flex flex-col justify-between border-t border-primary/25 bg-footer p-7 text-background sm:p-10 lg:border-l lg:border-t-0 lg:p-12" aria-label="Booking help">
            <div>
              <span className="grid size-12 place-items-center rounded-full border border-accent/45 text-accent">
                <CalendarDays size={22} aria-hidden="true" />
              </span>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-accent">Prefer to talk?</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">We&apos;re happy to help.</h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-background/70">
                Call the salon if you have questions about a service or need help planning your visit.
              </p>
            </div>
            <a href={SITE_INFO.phoneHref} className="mt-10 block border-t border-background/20 pt-7 text-2xl font-semibold text-accent transition hover:text-accent-soft sm:text-3xl">
              {SITE_INFO.phone}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
