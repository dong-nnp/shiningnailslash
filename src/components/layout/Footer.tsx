import { SITE_INFO } from "@/constants/site";
import { SiteAddress } from "./SiteAddress";
import { SiteLogo } from "./SiteLogo";

export function Footer() {
  return (
    <footer className="bg-footer text-background">
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-12 border-b border-border/20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <SiteLogo footer />
            <p className="mt-6 max-w-sm text-sm leading-7 text-background/70">
              Relaxing, professional beauty care designed around your style in Newark, Delaware.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contact</h2>
            <address className="mt-5 text-sm not-italic leading-6 text-background/70">
              <SiteAddress className="transition hover:text-accent" />
            </address>
          </div>
        </div>
        <p className="pt-7 text-xs text-background/50">© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
