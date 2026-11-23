"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NAVIGATION } from "@/constants/site";
import { SiteAddress } from "./SiteAddress";
import { SiteLogo } from "./SiteLogo";

const mobileNavigation = NAVIGATION.filter(({ href }) => href !== "/promotion");

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
        className="grid size-12 place-items-center rounded-none border-0 bg-transparent text-primary transition hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Menu aria-hidden="true" size={22} />
      </button>

      {mounted && open
        ? createPortal(
            <div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed inset-0 z-[100] flex flex-col bg-background lg:hidden"
            >
              <div className="shrink-0 border-b border-primary/30 bg-header pt-[env(safe-area-inset-top)]">
                <div className="site-container flex h-[76px] items-center justify-between">
                  <SiteLogo onClick={() => setOpen(false)} />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setOpen(false)}
                    className="grid size-12 place-items-center text-primary transition hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <X aria-hidden="true" size={22} />
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]">
                <nav aria-label="Mobile navigation" className="site-container flex min-h-full flex-col py-6 sm:py-8">
                  <ul className="divide-y divide-border border-y border-border">
                    {mobileNavigation.map((item, index) => {
                      const active = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={`flex min-h-14 items-center justify-between text-lg font-medium transition hover:text-primary sm:min-h-16 sm:text-xl ${active ? "text-primary" : "text-ink"}`}
                          >
                            {item.label}
                            <span className="text-xs font-normal tabular-nums text-muted sm:text-sm">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <Link
                    href="/booking"
                    onClick={() => setOpen(false)}
                    className="mt-6 inline-flex min-h-12 shrink-0 items-center justify-center rounded-sm bg-gradient-to-b from-accent-soft to-primary px-6 text-sm font-bold uppercase tracking-[0.1em] text-ink transition hover:from-primary hover:to-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:mt-8"
                  >
                    Book Appointment
                  </Link>
                  <div className="mt-auto pt-6 text-sm leading-6 text-muted sm:pt-8">
                    <SiteAddress className="transition hover:text-primary" />
                  </div>
                </nav>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
