import Link from "next/link";
import { SITE_INFO } from "@/constants/site";

export function SiteLogo({ footer = false, onClick }: { footer?: boolean; onClick?: () => void }) {
  const [first, ...rest] = SITE_INFO.logoName.split(" ");

  return (
    <Link href="/" onClick={onClick} aria-label={SITE_INFO.name + " home"} className="group inline-flex shrink-0 items-center gap-2 sm:gap-3">
      <span className={footer
        ? "grid size-12 place-items-center rounded-full border border-accent/60 text-[10px] font-bold text-accent"
        : "grid size-12 place-items-center rounded-full border border-primary/50 bg-surface text-[10px] font-bold text-primary transition group-hover:border-primary group-hover:bg-accent-soft"
      }>
        {first}
      </span>{" "}
      <span className={footer
        ? "text-lg font-semibold tracking-[0.13em]"
        : "text-base font-semibold tracking-[0.13em] text-ink"
      }>
        {rest.join(" ")}
      </span>
    </Link>
  );
}
