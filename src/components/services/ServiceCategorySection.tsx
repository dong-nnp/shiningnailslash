import Image from "next/image";
import { ServicePriceTable } from "./ServicePriceTable";
import type { ServiceCategory } from "@/constants/services";

type ServiceCategorySectionProps = {
  category: ServiceCategory;
  soft?: boolean;
};

const CATEGORY_IMAGES: Partial<Record<string, { src: string; alt: string }>> = {
  "manicure-pedicure": {
    src: "/images/services/nude-manicure-pedicure.webp",
    alt: "Glossy nude manicure and pedicure",
  },
  waxing: {
    src: "/images/services/leg-waxing-treatment.webp",
    alt: "Waxing treatment on a lower leg",
  },
  eyelashes: {
    src: "/images/services/lash-extensions-application.webp",
    alt: "Eyelash extensions being applied with tweezers",
  },
};

export function ServiceCategorySection({ category, soft = false }: ServiceCategorySectionProps) {
  const image = CATEGORY_IMAGES[category.id];
  const isSplit = category.id === "waxing" || category.id === "eyelashes";
  const isAdditional = category.id === "additional";

  return (
    <section
      id={category.id}
      className={`scroll-mt-40 border-b border-primary/15 py-16 md:py-20 ${soft ? "bg-surface-secondary" : "bg-background"}`}
    >
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow text-primary">{category.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl">{category.title}</h2>
        </div>

        {isSplit && image ? (
          <div className={`mt-10 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 ${category.id === "eyelashes" ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
            <div className={`relative aspect-[3/2] overflow-hidden rounded-sm border border-primary/30 bg-surface shadow-soft lg:sticky lg:top-40 ${category.id === "eyelashes" ? "lg:order-2" : ""}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1023px) 92vw, 42vw" className="object-cover" />
            </div>
            <div className={`border-t border-primary/50 ${category.id === "eyelashes" ? "lg:order-1" : ""}`}>
              <ServicePriceTable services={category.services} />
            </div>
          </div>
        ) : (
          <div className="mt-10">
            {image ? (
              <div className="relative mb-10 h-[240px] w-full overflow-hidden rounded-sm border border-primary/30 bg-surface shadow-soft sm:h-auto sm:min-h-[240px] sm:aspect-[16/6]">
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1536px) 94vw, 1440px" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
              </div>
            ) : null}
            <div className="border-t border-primary/50">
              <ServicePriceTable services={category.services} columns={isAdditional ? 2 : 1} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
