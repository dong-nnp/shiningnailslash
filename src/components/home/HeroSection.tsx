import { ArrowRight, Facebook, Instagram, MapPin, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE_INFO } from "@/constants/site";

const socialLinks = [
  { label: "Facebook", href: SITE_INFO.facebookUrl, icon: Facebook },
  { label: "Instagram", href: SITE_INFO.instagramUrl, icon: Instagram },
  { label: "Google Review", href: SITE_INFO.reviewUrl, icon: Star },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-primary/25 bg-background">
      <div className="site-container relative grid min-h-[680px] items-center gap-12 py-8 max-[359px]:pt-5 sm:py-12 md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-14 xl:min-h-[740px]">
        <div className="relative z-10 pt-2 lg:pt-0">
          <div className="inline-flex items-center gap-2 rounded-sm border border-primary/45 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.17em] text-primary max-[359px]:px-3 max-[359px]:text-[10px] max-[359px]:tracking-[0.1em]">
            <MapPin size={14} aria-hidden="true" /> {SITE_INFO.name} · Newark, DE
          </div>
          <h1 className="mt-5 max-w-2xl text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.055em] text-ink max-[359px]:mt-4 max-[359px]:text-[2.35rem] sm:mt-7 sm:text-6xl lg:text-[4.2rem] xl:text-[4.8rem]">
            Nail Your Style
            <span className="mt-2 block font-normal italic text-primary">
              With Us.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted max-[359px]:mt-4 max-[359px]:text-sm max-[359px]:leading-6 sm:mt-7 sm:text-lg sm:leading-8">
            Relax, refresh, and discover professional nail care designed around
            your style at {SITE_INFO.name} in Newark.
          </p>
          <div className="mt-6 grid grid-cols-[1.25fr_1fr] gap-2 max-[359px]:mt-5 min-[430px]:flex min-[430px]:gap-3 sm:mt-9">
            <ButtonLink href="/booking" className="gap-2 text-center max-[429px]:px-2 max-[429px]:text-[11px] max-[429px]:tracking-[0.06em]">
              Book Appointment <ArrowRight size={17} className="shrink-0 max-[359px]:hidden" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" className="max-[429px]:px-2 max-[429px]:text-[11px] max-[429px]:tracking-[0.06em]">
              View Services
            </ButtonLink>
          </div>
          <nav aria-label="Social media and reviews" className="mt-3 flex flex-wrap gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-12 shrink-0 place-items-center rounded-full border border-border bg-surface-secondary text-primary-hover transition hover:border-primary hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="mt-10 flex items-start gap-4 border-t border-primary/15 pt-6 sm:max-w-lg">
            <Sparkles
              className="mt-0.5 shrink-0 text-primary"
              size={20}
              aria-hidden="true"
            />
            <p className="text-sm leading-6 text-muted">
              Modern techniques, attentive professionals, and a space made for
              slowing down.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[650px] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-primary/20 shadow-soft sm:aspect-[5/5.4] lg:aspect-[4/5] xl:aspect-[5/5.5]">
            <Image
              src="/images/home/pink-french-tip-manicure.webp"
              alt="Pink French-tip nail art against a cream knit"
              fill
              priority
              sizes="(max-width: 1023px) 92vw, 52vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent"
            />
          </div>
          <div className="absolute -bottom-5 left-4 rounded-sm border border-primary/50 bg-surface/95 px-5 py-4 shadow-md backdrop-blur-md sm:left-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Closed Tuesdays
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              Check our hours before your visit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
