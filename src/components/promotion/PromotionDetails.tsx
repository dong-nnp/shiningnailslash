import { CalendarDays, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VALUES } from "@/constants/home";
import { VISIT_STEPS } from "@/constants/promotions";

const STEP_ICONS = [CalendarDays, Phone, MapPin] as const;

export function PromotionDetails() {
  return (
    <>
      <section className="section-space bg-background">
        <div className="site-container">
          <SectionHeading
            eyebrow="Simple from Start to Finish"
            title="Plan Your First Visit"
            description="Plan your first visit in three easy, straightforward steps."
          />
          <ol className="mt-12 grid border-t border-primary/40 md:grid-cols-3">
            {VISIT_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <li key={step.number} className={`relative border-b border-border px-1 py-8 sm:px-6 md:min-h-64 md:py-10 ${index < VISIT_STEPS.length - 1 ? "md:border-r" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-[0.18em] text-primary">{step.number}</span>
                    <Icon size={20} className="text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mt-10 text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-muted sm:text-base">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section-space bg-footer text-background">
        <div className="site-container">
          <SectionHeading
            eyebrow="Why Visit Shining Nails & Lash"
            title="Thoughtful care from the moment you arrive."
            description="Explore nail and beauty services for your next visit."
            inverse
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-background/15 bg-background/15 md:grid-cols-3">
            {VALUES.map(({ number, title, description, icon: Icon }) => (
              <div key={number} className="bg-footer p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.18em] text-accent">{number}</span>
                  <Icon size={20} className="text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-8 text-xl font-semibold text-background">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-background/70">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
