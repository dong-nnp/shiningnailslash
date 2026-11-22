import { AboutPreview } from "@/components/home/AboutPreview";
import { BookingCTA } from "@/components/home/BookingCTA";
import { HeroSection } from "@/components/home/HeroSection";
import { InspirationSection } from "@/components/home/InspirationSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ValuesSection } from "@/components/home/ValuesSection";
import { VisitSection } from "@/components/home/VisitSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutPreview />
      <ValuesSection />
      <ServicesPreview />
      <InspirationSection />
      <ReviewsSection />
      <VisitSection />
      <BookingCTA />
    </main>
  );
}
