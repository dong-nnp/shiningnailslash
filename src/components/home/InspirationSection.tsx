import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function InspirationSection() {
  return (
    <section className="bg-background pb-16 md:pb-20 lg:pb-24">
      <div className="site-container">
        <div className="relative min-h-[460px] overflow-hidden rounded-sm border border-primary/35 bg-accent-soft sm:min-h-[520px] lg:min-h-[500px]">
          <Image
            src="/images/home/lavender-floral-nail-art.webp"
            alt="Lavender nail art with sculpted floral details"
            fill
            sizes="(max-width: 1536px) 94vw, 1440px"
            className="object-cover object-[65%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-footer/88 via-primary/65 to-accent/10 sm:via-primary/50 lg:to-transparent" />
          <div className="relative z-10 flex min-h-[460px] max-w-xl flex-col justify-center px-6 py-14 text-white sm:min-h-[520px] sm:px-12 lg:min-h-[500px] lg:px-16">
            <p className="eyebrow text-accent-soft">Your Style, Your Nails</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
              Find a look that feels like you.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-white/74 sm:text-lg">
              From timeless finishes to standout details, discover inspiration for your next set.
            </p>
            <ButtonLink href="/gallery" variant="light" className="mt-8 w-fit gap-2">
              View Gallery <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
