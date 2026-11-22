import type { Metadata } from "next";
import { ContactCTA } from "@/components/contact/ContactCTA";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactHero } from "@/components/contact/ContactHero";

import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Shining Nails & Lash | Newark, DE 19711",
  description:
    "Contact Shining Nails & Lash in Newark, Delaware. Find our address, phone number, business hours, directions, and booking information.",
  alternates: { canonical: "/contact" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Contact Shining Nails & Lash | Newark, DE 19711",
    description: "Call or visit Shining Nails & Lash on Capitol Trail in Newark, Delaware.",
    url: "/contact",
    images: [
      {
        url: "/images/contact/red-polish-manicure.webp",
        width: 1500,
        height: 1000,
        alt: "Red nail polish being applied during a manicure",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactDetails />
      <ContactCTA />
    </main>
  );
}
