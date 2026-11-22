import { ArrowDown, ArrowRight, Images } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function GalleryHero() {
  return (
    <section className="border-b border-primary/25 bg-background">
      <div className="site-container py-12 text-center md:py-16 lg:py-20">
        <div className="mx-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          <Images size={16} aria-hidden="true" /> Our Gallery
        </div>
        <h1 className="mx-auto mt-5 max-w-3xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
          Nail Art Made
          <span className="mt-2 block font-normal italic text-primary">to Inspire.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          Explore a glimpse of the styles, details, and nail artistry you can discover at Shining Nails & Lash in Newark, Delaware.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted">
          From clean, timeless finishes to expressive details, find inspiration for your next visit.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 min-[430px]:flex-row">
          <ButtonLink href="/booking" className="gap-2">
            Book Appointment <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="#gallery-collection" variant="secondary" className="gap-2">
            Explore Gallery <ArrowDown size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
