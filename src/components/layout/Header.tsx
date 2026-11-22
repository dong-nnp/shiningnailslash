import Link from "next/link";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileMenu } from "./MobileMenu";
import { SiteLogo } from "./SiteLogo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-primary/30 bg-header/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="site-container flex h-[76px] items-center justify-between lg:h-[84px]">
        <SiteLogo />

        <DesktopNavigation />

        <div className="hidden lg:block">
          <Link
            href="/booking"
            className="inline-flex min-h-12 items-center rounded-sm bg-gradient-to-b from-accent-soft to-primary px-6 text-sm font-bold uppercase tracking-[0.1em] text-ink transition hover:from-primary hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Book Now
          </Link>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
