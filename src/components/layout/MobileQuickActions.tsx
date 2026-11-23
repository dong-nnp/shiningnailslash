import { Facebook, MapPin, Navigation, Phone } from "lucide-react";
import { SITE_INFO } from "@/constants/site";

const actions = [
  { label: "Call Us", href: SITE_INFO.phoneHref, icon: Phone, external: false },
  { label: "Facebook", href: SITE_INFO.facebookUrl, icon: Facebook, external: true },
  { label: "Get Direction", href: SITE_INFO.directionsUrl, icon: Navigation, external: true },
  { label: "Google Review", href: SITE_INFO.reviewUrl, icon: MapPin, external: true },
];

export function MobileQuickActions() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/30 bg-header pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] lg:hidden"
    >
      <ul className="grid grid-cols-4 divide-x divide-primary/25">
        {actions.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="flex h-full min-h-[60px] flex-col items-center justify-center gap-1 px-1 text-center text-xs font-semibold leading-tight text-primary-hover transition hover:bg-accent-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary max-[359px]:text-[11px]"
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
