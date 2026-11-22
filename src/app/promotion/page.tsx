import type { Metadata } from "next";
import { PromotionCTA } from "@/components/promotion/PromotionCTA";
import { PromotionDetails } from "@/components/promotion/PromotionDetails";
import { PromotionHero } from "@/components/promotion/PromotionHero";
import { PromotionOffer } from "@/components/promotion/PromotionOffer";

import { FIRST_VISIT_IMAGE } from "@/constants/promotions";

import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: "Plan Your First Visit | Shining Nails & Lash | Newark, DE",
  description:
    "Plan your first visit to Shining Nails & Lash in Newark, Delaware. Browse services, find payment information, and learn how to book.",
  alternates: { canonical: "/promotion" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Plan Your First Visit | Shining Nails & Lash | Newark, DE",
    description: "Find payment information and plan your first visit to Shining Nails & Lash in Newark, Delaware.",
    url: "/promotion",
    images: [{ url: FIRST_VISIT_IMAGE.src, alt: FIRST_VISIT_IMAGE.alt, width: FIRST_VISIT_IMAGE.width, height: FIRST_VISIT_IMAGE.height }],
  },
};

export default function PromotionPage() {
  return (
    <main>
      <PromotionHero />
      <PromotionOffer />
      <PromotionDetails />
      <PromotionCTA />
    </main>
  );
}
