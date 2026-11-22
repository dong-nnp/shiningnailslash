import type { Metadata } from "next";
import { GalleryCTA } from "@/components/gallery/GalleryCTA";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GALLERY_ITEMS } from "@/constants/gallery";

import { SITE_INFO } from "@/constants/site";

const preview = GALLERY_ITEMS[0];

export const metadata: Metadata = {
  title: "Nail Art Gallery | Shining Nails & Lash | Newark, DE",
  description:
    "Explore nail art and manicure inspiration from Shining Nails & Lash in Newark, Delaware, and find ideas for your next appointment.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    siteName: SITE_INFO.name,
    title: "Nail Art Gallery | Shining Nails & Lash | Newark, DE",
    description: "Explore modern manicure and nail art inspiration for your next visit to Shining Nails & Lash.",
    url: "/gallery",
    images: [
      {
        url: preview.src,
        width: preview.width,
        height: preview.height,
        alt: preview.alt,
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <main>
      <GalleryHero />
      <GalleryGrid />
      <GalleryCTA />
    </main>
  );
}
