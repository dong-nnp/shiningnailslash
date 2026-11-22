import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
} & ComponentPropsWithoutRef<typeof Link>;

export function ButtonLink({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-gradient-to-b from-accent-soft to-primary text-ink hover:from-primary hover:to-accent-soft",
    secondary:
      "border border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
    light: "bg-surface text-primary hover:bg-accent-soft hover:text-ink",
  };

  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
