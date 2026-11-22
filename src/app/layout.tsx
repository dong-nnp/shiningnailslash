import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileQuickActions } from "@/components/layout/MobileQuickActions";
import { SITE_INFO } from "@/constants/site";

const siteUrl = process.env.SITE_URL || (process.env.VERCEL_URL && "https://" + process.env.VERCEL_URL);

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: SITE_INFO.name + " | Nail Salon in Newark, DE 19711",
  description:
    "Relax and refresh at Shining Nails & Lash in Newark, DE. Explore professional nail enhancement, pedicure, waxing and eyelash services on Capitol Trail.",
  openGraph: {
    title: SITE_INFO.name + " | Nail Salon in Newark, DE 19711",
    description:
      "Professional nail and beauty care in a relaxed, welcoming environment on Capitol Trail in Newark.",
    url: "/",
    siteName: SITE_INFO.name,
    images: [{ url: "/images/home/pink-french-tip-manicure.webp", width: 1122, height: 1402, alt: "Pink French-tip nail art against a cream knit" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="pb-[calc(61px+env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] lg:pb-0">
        <Header />
        {children}
        <Footer />
        <MobileQuickActions />
      </body>
    </html>
  );
}
