import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function BookingCTA() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-accent-soft px-6 py-14 text-center text-ink sm:px-12 sm:py-16 lg:px-20 lg:py-20">
          <Image src="/images/home/booking-background.webp" alt="" fill sizes="94vw" className="object-cover opacity-20" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-soft/95 via-accent/90 to-primary/80" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="eyebrow text-primary-hover">Ready for your next set?</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">Make time for a little self-care.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/80 sm:text-lg">
              Professional beauty care in a relaxed, welcoming environment in Newark, DE.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
              <ButtonLink href="/booking" variant="light" className="gap-2">Book Appointment <ArrowRight size={17} aria-hidden="true" /></ButtonLink>
              <ButtonLink href="/services" variant="secondary">View Services</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
