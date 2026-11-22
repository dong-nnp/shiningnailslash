import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SiteAddress } from "@/components/layout/SiteAddress";

export function ServicesHero() {
  return (
    <section className="border-b border-primary/25 bg-background">
      <div className="site-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
        <div>
          <p className="eyebrow text-primary">Our Services</p>
          <h1 className="mt-5 max-w-xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
            Services Made
            <span className="mt-2 block font-normal italic text-primary">for Your Style.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Explore nail, beauty, and self-care services at Shining Nails & Lash in Newark, Delaware.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
            <ButtonLink href="/booking" className="gap-2">
              Book Appointment <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#service-menu" variant="secondary" className="gap-2">
              Explore Menu <ArrowDown size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-8 flex items-start gap-3 border-t border-border pt-5 text-sm leading-6 text-muted">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <p><SiteAddress className="transition hover:text-primary" /></p>
          </div>
        </div>

        <div className="relative aspect-[3/2] overflow-hidden rounded-sm border border-primary/30 bg-surface shadow-soft">
          <Image
            src="/images/services/pink-almond-nails.webp"
            alt="Glossy pink almond manicure"
            fill
            priority
            sizes="(max-width: 1023px) 92vw, 55vw"
            className="object-cover object-bottom"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
