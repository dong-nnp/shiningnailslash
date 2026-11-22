import { ArrowDown, ArrowRight, CalendarCheck, MapPin } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SiteAddress } from "@/components/layout/SiteAddress";

export function BookingHero() {
  return (
    <section className="overflow-hidden border-b border-primary/25 bg-background">
      <div className="site-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            <CalendarCheck size={16} aria-hidden="true" /> Book Your Visit
          </div>
          <h1 className="mt-5 max-w-xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
            Your Next Nail Day
            <span className="mt-2 block font-normal italic text-primary">Starts Here.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Choose your service and reserve your next visit to Shining Nails & Lash in Newark, Delaware.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
            <ButtonLink href="#book-online" className="gap-2">
              Booking Details <ArrowDown size={17} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" className="gap-2">
              View Services <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-8 flex items-start gap-3 border-t border-border pt-5 text-sm leading-6 text-muted">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <p><SiteAddress className="transition hover:text-primary" /></p>
          </div>
        </div>

        <figure className="overflow-hidden rounded-sm border border-primary/30 bg-surface shadow-soft">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/booking/taupe-almond-manicure.webp"
              alt="Glossy taupe almond manicure"
              fill
              priority
              sizes="(max-width: 1023px) 92vw, 55vw"
              className="object-cover object-[center_65%]"
            />
          </div>
          <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-5 py-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Closed Tuesdays</span>
            <span className="text-sm font-medium leading-6 text-ink">Pick a service and a time that works for you.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
