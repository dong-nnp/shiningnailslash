import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ServicesCTA() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-sm border border-primary/40 bg-gradient-to-r from-accent-soft via-accent to-primary px-6 py-14 text-center text-ink sm:px-12 sm:py-16 lg:px-20">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full border border-background/35" />
          <div aria-hidden="true" className="absolute -right-10 -top-10 size-64 rounded-full border border-background/25" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="eyebrow text-primary-hover">Ready for your next visit?</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Find your favorite service and make it yours.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-ink/80 sm:text-lg">
              Book your next appointment with Shining Nails & Lash in Newark, Delaware.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
              <ButtonLink href="/booking" variant="light" className="gap-2">
                Book Appointment <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Contact Us</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
