import { VALUES } from "@/constants/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ValuesSection() {
  return (
    <section className="section-space border-y border-border bg-surface-secondary">
      <div className="site-container">
        <SectionHeading
          eyebrow="Why Shining Nails & Lash?"
          title="Care You Can Feel"
          description="The details behind a comfortable, polished experience — from the products we choose to the attention we bring."
        />
        <div className="mt-12 grid gap-0 border-y border-border md:grid-cols-3">
          {VALUES.map(({ number, title, description, icon: Icon }, index) => (
            <article key={title} className={`group py-8 md:px-8 md:py-10 ${index !== 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.2em] text-primary/55">{number}</span>
                <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-primary transition duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
