import { ArrowUpRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE_INFO } from "@/constants/site";

export function BookingFinalCTA() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-gradient-to-r from-accent-soft via-accent to-primary px-6 py-14 text-center text-ink sm:px-12 sm:py-16 lg:px-20">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full border border-background/35" />
          <div aria-hidden="true" className="absolute -bottom-28 -left-20 size-64 rounded-full border border-background/25" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="eyebrow text-primary-hover">Ready When You Are</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">Plan your next visit.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/80 sm:text-lg">Call the salon to book or browse the service menu before you decide.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
              <ButtonLink href={SITE_INFO.phoneHref} variant="light" className="gap-2">
                <Phone size={17} aria-hidden="true" /> Call to Book
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" className="gap-2">
                View Services <ArrowUpRight size={17} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
