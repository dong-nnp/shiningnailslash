import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutPreview() {
  return (
    <section className="section-space bg-background">
      <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[620px] lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-primary/45 sm:aspect-[5/5.4] lg:aspect-[4/5]">
            <Image
              src="/images/home/nude-polish-application.webp"
              alt="A sheer nude manicure being finished with polish"
              fill
              sizes="(max-width: 1023px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-7 right-3 max-w-[235px] rounded-sm bg-gradient-to-br from-accent-soft to-accent p-5 text-ink shadow-md sm:right-7 sm:p-6">
            <p className="text-3xl font-semibold">A moment</p>
            <p className="mt-1 text-sm leading-6 text-ink/75">
              to unwind, revitalize, and feel beautifully yourself.
            </p>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <SectionHeading
            eyebrow="Who We Are"
            title="More Than Beautiful Nails"
          />
          <div className="mt-6 space-y-5 text-base leading-7 text-muted sm:text-lg sm:leading-8">
            <p>
              Shining Nails & Lash offers a relaxing environment and refreshing pampering
              treatments for guests in Newark, Delaware.
            </p>
            <p>
              From a polished everyday look to a little extra self-care, our
              team brings thoughtfulness and attention to every visit.
            </p>
          </div>
          <ul className="mt-7 grid gap-3 text-sm font-medium text-ink sm:grid-cols-2">
            {[
              "Relaxing environment",
              "Current nail techniques",
              "Wide color selection",
              "Attentive service",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-primary">
                  <Check size={14} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/services"
            className="group mt-9 inline-flex min-h-11 items-center gap-2 border-b border-primary/35 text-sm font-semibold text-primary transition hover:border-primary"
          >
            Explore Services{" "}
            <ArrowUpRight
              size={17}
              className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
