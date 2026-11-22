import Link from "next/link";
import { NAVIGATION, SITE_INFO } from "@/constants/site";
import { SiteAddress } from "./SiteAddress";
import { SiteLogo } from "./SiteLogo";

export function Footer() {
  return (
    <footer className="bg-footer text-background">
      <div className="site-container py-16 lg:py-20">
        <div className="grid gap-12 border-b border-border/20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_1fr_1fr] lg:gap-10">
          <div>
            <SiteLogo footer />
            <p className="mt-6 max-w-sm text-sm leading-7 text-background/70">
              Relaxing, professional beauty care designed around your style in Newark, Delaware.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Quick Links</h2>
            <ul className="mt-5 space-y-3 text-sm text-background/70">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-accent">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contact</h2>
            <address className="mt-5 space-y-3 text-sm not-italic leading-6 text-background/70">
              <p><SiteAddress className="transition hover:text-accent" /></p>
              <p><a href={SITE_INFO.phoneHref} className="text-accent transition hover:text-accent-soft">{SITE_INFO.phone}</a></p>
            </address>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Business Hours</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {SITE_INFO.hours.map((hours) => (
                <div key={hours.days}>
                  <dt className="font-medium text-background">{hours.days}</dt>
                  <dd className="mt-1 text-background/65">{hours.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-7 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
          <p>{SITE_INFO.address[1]}</p>
        </div>
      </div>
    </footer>
  );
}
