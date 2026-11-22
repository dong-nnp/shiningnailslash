import type { Metadata } from "next";
import { PolicyCTA } from "@/components/policy/PolicyCTA";
import { PolicyContent } from "@/components/policy/PolicyContent";
import { PolicyHero } from "@/components/policy/PolicyHero";

import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: "Salon Policy | Shining Nails & Lash | Newark, DE",
  description:
    "Review general salon guidelines for appointments, service concerns, promotions and visits to Shining Nails & Lash in Newark, Delaware.",
  alternates: { canonical: "/policy" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Salon Policy | Shining Nails & Lash | Newark, DE",
    description:
      "Review general salon guidelines for appointments, service concerns, promotions and visits to Shining Nails & Lash in Newark, Delaware.",
    url: "/policy",
    images: [{ url: "/images/home/pink-french-tip-manicure.webp", width: 1122, height: 1402, alt: "Pink French-tip nail art against a cream knit" }],
  },
};

export default function PolicyPage() {
  return (
    <main>
      <PolicyHero />
      <PolicyContent />
      <PolicyCTA />
    </main>
  );
}
