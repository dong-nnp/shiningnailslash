import type { Metadata } from "next";
import { BookingFinalCTA } from "@/components/booking/BookingFinalCTA";
import { BookingHero } from "@/components/booking/BookingHero";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { BookingServices } from "@/components/booking/BookingServices";
import { BookingVisit } from "@/components/booking/BookingVisit";

import { SITE_INFO } from "@/constants/site";

export const metadata: Metadata = {
  title: "Book an Appointment | Shining Nails & Lash | Newark, DE",
  description:
    "Call Shining Nails & Lash in Newark, Delaware to book a nail or beauty appointment.",
  alternates: { canonical: "/booking" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Book an Appointment | Shining Nails & Lash | Newark, DE",
    description: "Reserve your next nail and beauty appointment with Shining Nails & Lash in Newark, Delaware.",
    url: "/booking",
    images: [
      {
        url: "/images/booking/taupe-almond-manicure.webp",
        width: 1600,
        height: 1600,
        alt: "Glossy taupe almond manicure",
      },
    ],
  },
};

export default function BookingPage() {
  return (
    <main>
      <BookingHero />
      <BookingProvider />
      <BookingServices />
      <BookingVisit />
      <BookingFinalCTA />
    </main>
  );
}
