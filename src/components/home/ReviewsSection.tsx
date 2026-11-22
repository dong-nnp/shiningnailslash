import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE_INFO } from "@/constants/site";

export function ReviewsSection() {
  return (
    <section className="section-space border-y border-primary/20 bg-background">
      <div className="site-container">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Share Your Experience"
          description="Tell us about your visit to Shining Nails & Lash."
        />
        <div className="mt-10 text-center">
          <ButtonLink href={SITE_INFO.reviewUrl} target="_blank" rel="noopener noreferrer" variant="secondary" className="gap-2">
            Leave a Google Review <ExternalLink size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
