import { ArrowRight, WalletCards } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FIRST_VISIT_IMAGE } from "@/constants/promotions";
import { PAYMENT_NOTICE } from "@/constants/services";

export function PromotionOffer() {
  return (
    <section className="section-space bg-surface-secondary">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-sm border border-primary/40 bg-surface shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[650px]">
            <Image
              src={FIRST_VISIT_IMAGE.src}
              alt={FIRST_VISIT_IMAGE.alt}
              fill
              sizes="(max-width: 1023px) 94vw, 52vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-footer/35 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 border border-accent/45 bg-footer/80 px-5 py-4 text-background shadow-md backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Your First Visit</p>
              <p className="mt-1 text-sm text-background/80">A fresh look and a warm welcome.</p>
            </div>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden p-7 sm:p-10 lg:p-12 xl:p-16">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-64 rounded-full border border-primary/15" />
            <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full border border-primary/15" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <WalletCards size={16} aria-hidden="true" /> Payment Information
              </div>
              <h2 className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
                {PAYMENT_NOTICE.title}
              </h2>
              <p className="mt-7 max-w-lg border-t border-border pt-6 text-base leading-7 text-muted sm:text-lg">
                {PAYMENT_NOTICE.description}
              </p>
              <ButtonLink href="/services" className="mt-8 gap-2">
                View Services <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
