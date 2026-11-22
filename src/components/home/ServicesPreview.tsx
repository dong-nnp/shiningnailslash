import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/constants/home";

export function ServicesPreview() {
  return (
    <section className="section-space bg-background">
      <div className="site-container">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title="Simply Beautiful"
            description="Thoughtful beauty services for your nails and beyond, delivered in a space where you can settle in and relax."
          />
          <Link href="/services" className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary">
            View All Services <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Link href="/services" key={service.title} className={`service-card group ${index % 2 === 1 ? "lg:mt-10" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-primary/30 bg-surface-secondary">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 24vw"
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.035]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-accent/60 to-transparent" />
                <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-accent-soft/95 text-primary shadow-sm backdrop-blur transition group-hover:bg-primary group-hover:text-white">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="px-1 pt-5">
                <h3 className="text-xl font-semibold tracking-[-0.025em] text-ink transition group-hover:text-primary">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  View Menu <ArrowRight size={14} className="transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
