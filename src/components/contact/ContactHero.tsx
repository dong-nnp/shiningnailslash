import { ArrowRight, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE_INFO } from "@/constants/site";

export function ContactHero() {
  return (
    <section className="overflow-hidden border-b border-primary/25 bg-background">
      <div className="site-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            <MapPin size={16} aria-hidden="true" /> Get in Touch
          </div>
          <h1 className="mt-5 max-w-xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
            We&apos;d Love to
            <span className="mt-2 block font-normal italic text-primary">
              Hear From You.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Have a question about our services, your appointment, or your next
            visit? Get in touch with Shining Nails & Lash in Newark, Delaware.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            Call or visit us. Our team will be happy to help.
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[430px]:flex-row">
            <ButtonLink href={SITE_INFO.phoneHref} className="gap-2">
              <Phone size={17} aria-hidden="true" /> Call Us
            </ButtonLink>
            <ButtonLink href="/booking" variant="secondary" className="gap-2">
              Book Appointment <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-primary/30 bg-surface shadow-soft sm:aspect-[3/2]">
          <Image
            src="/images/contact/red-polish-manicure.webp"
            alt="Red nail polish being applied during a manicure"
            fill
            priority
            sizes="(max-width: 1023px) 92vw, 55vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent"
          />
          <div className="absolute bottom-5 left-5 right-5 border border-primary/35 bg-surface/95 px-5 py-4 shadow-md backdrop-blur-md sm:left-auto sm:max-w-xs">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Shining Nails & Lash · Newark, DE
            </p>
            <p className="mt-1 text-sm font-medium leading-6 text-ink">
              Questions are always welcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
