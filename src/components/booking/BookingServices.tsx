import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICE_CATEGORIES } from "@/constants/services";

export function BookingServices() {
  return (
    <section className="section-space bg-background">
      <div className="site-container">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Explore Before You Book"
            title="Find the service that feels right."
            description="Review our service categories and pricing, then return here when you are ready to reserve your visit."
          />
          <Link href="/services" className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary">
            View Full Menu <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid border-t border-primary/40 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((category, index) => (
            <Link
              key={category.id}
              href={`/services#${category.id}`}
              className={`group flex min-h-32 items-center justify-between gap-5 border-b border-border px-1 py-6 transition hover:bg-surface-secondary sm:px-6 ${index % 2 === 0 ? "sm:border-r" : ""} ${index % 3 !== 2 ? "lg:border-r" : "lg:border-r-0"}`}
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{category.eyebrow}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink transition group-hover:text-primary">{category.title}</h3>
              </div>
              <ArrowRight size={18} className="shrink-0 text-primary transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
