import {
  BadgePercent,
  CalendarDays,
  Clock3,
  HeartHandshake,
  PackageCheck,
  ShieldCheck,
  Users,
  WalletCards,
  CalendarX2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { POLICY_PAGE_COPY, POLICY_SECTIONS } from "@/constants/policies";

const POLICY_ICONS = [
  CalendarDays,
  CalendarX2,
  Clock3,
  HeartHandshake,
  ShieldCheck,
  Users,
  PackageCheck,
  WalletCards,
  BadgePercent,
] as const;

const quickLinkClass =
  "inline-flex min-h-11 shrink-0 items-center border border-primary/30 bg-surface px-4 text-sm font-medium text-ink transition hover:border-primary hover:bg-accent-soft hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

export function PolicyContent() {
  return (
    <section className="section-space bg-surface-secondary" aria-labelledby="policy-introduction-title">
      <div className="site-container">
        <div className="max-w-3xl">
          <p className="eyebrow text-primary">{POLICY_PAGE_COPY.introductionEyebrow}</p>
          <h2 id="policy-introduction-title" className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.75rem]">
            {POLICY_PAGE_COPY.introductionTitle}
          </h2>
          <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
            {POLICY_PAGE_COPY.introduction}
          </p>
        </div>

        <nav aria-label={POLICY_PAGE_COPY.navigationLabel} className="-mx-5 mt-10 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 lg:hidden">
          <div className="flex w-max gap-2">
            {POLICY_SECTIONS.map((section) => (
              <a key={section.id} href={`#${section.id}`} className={quickLinkClass}>
                {section.navLabel}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <aside className="sticky top-28 hidden border-t border-primary/40 lg:block">
            <p className="eyebrow border-b border-border py-5 text-primary">{POLICY_PAGE_COPY.navigationLabel}</p>
            <nav aria-label={`${POLICY_PAGE_COPY.navigationLabel} sidebar`}>
              <ol className="divide-y divide-border">
                {POLICY_SECTIONS.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex min-h-12 items-center gap-3 py-3 text-sm font-medium text-muted transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <span className="text-xs font-bold tabular-nums tracking-[0.12em] text-primary/60 group-hover:text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.navLabel}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="border-t border-primary/40">
            {POLICY_SECTIONS.map((section, index) => {
              const Icon = POLICY_ICONS[index];

              return (
                <article
                  id={section.id}
                  key={section.id}
                  className="scroll-mt-28 border-b border-border py-9 sm:py-11"
                  aria-labelledby={`${section.id}-title`}
                >
                  <div className="flex items-center justify-between gap-5">
                    <span className="text-xs font-bold tracking-[0.18em] text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-primary">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 id={`${section.id}-title`} className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                    {section.title}
                  </h3>
                  <div className="mt-4 max-w-3xl space-y-3 text-base leading-8 text-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.action ? (
                    <Link
                      href={section.action.href}
                      className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-primary transition hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      {section.action.label} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
