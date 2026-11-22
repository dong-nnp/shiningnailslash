import type { Metadata } from "next";
import { ServiceCategoryNav } from "@/components/services/ServiceCategoryNav";
import { ServiceCategorySection } from "@/components/services/ServiceCategorySection";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { ServicesHero } from "@/components/services/ServicesHero";
import { PAYMENT_NOTICE, SERVICE_CATEGORIES } from "@/constants/services";

import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: "Services & Prices | Shining Nails & Lash | Newark, DE",
  description:
    "Explore manicure, pedicure, nail enhancement, waxing, eyelash and beauty services at Shining Nails & Lash in Newark, Delaware.",
  alternates: { canonical: "/services" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Services & Prices | Shining Nails & Lash | Newark, DE",
    description:
      "View Regular and Gel pricing for nail and beauty services at Shining Nails & Lash in Newark, Delaware.",
    url: "/services",
    images: [
      {
        url: "/images/services/pink-almond-nails.webp",
        width: 1600,
        height: 1600,
        alt: "Glossy pink almond manicure",
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServiceCategoryNav />
      {SERVICE_CATEGORIES.map((category, index) => (
        <ServiceCategorySection key={category.id} category={category} soft={index % 2 === 1} />
      ))}
      <div className="site-container py-8 text-sm leading-6 text-muted">
        <p className="font-semibold text-ink">{PAYMENT_NOTICE.title}</p>
        <p>{PAYMENT_NOTICE.description}</p>
      </div>
      <ServicesCTA />
    </main>
  );
}
