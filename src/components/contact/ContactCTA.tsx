import { ArrowRight, CalendarCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ContactCTA() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-gradient-to-r from-accent-soft via-accent to-primary px-6 py-14 text-center text-ink sm:px-12 sm:py-16 lg:px-20">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full border border-background/35" />
          <div aria-hidden="true" className="absolute -bottom-28 -left-20 size-64 rounded-full border border-background/25" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <CalendarCheck className="mx-auto text-primary-hover" size={24} aria-hidden="true" />
            <p className="eyebrow mt-5 text-primary-hover">Ready for Your Next Visit?</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">Book your time at Shining Nails & Lash.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/80 sm:text-lg">
              Whether you know your favorite service or need a little inspiration, we&apos;re ready for your next visit.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
              <ButtonLink href="/booking" variant="light" className="gap-2">
                Book Appointment <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">View Services</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
