import { ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { POLICY_PAGE_COPY } from "@/constants/policies";

export function PolicyHero() {
  return (
    <section className="overflow-hidden border-b border-primary/25 bg-background">
      <div className="site-container py-12 text-center md:py-16 lg:py-20">
        <div className="mx-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          <ShieldCheck size={16} aria-hidden="true" /> {POLICY_PAGE_COPY.heroEyebrow}
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
          {POLICY_PAGE_COPY.heroTitle}
          <span className="mt-2 block font-normal italic text-primary">{POLICY_PAGE_COPY.heroAccent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {POLICY_PAGE_COPY.heroDescription}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
          {POLICY_PAGE_COPY.heroSupportingText}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
          <ButtonLink href="/contact" className="gap-2">
            {POLICY_PAGE_COPY.contactLabel} <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/booking" variant="secondary">
            {POLICY_PAGE_COPY.bookingLabel}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
