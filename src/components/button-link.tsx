import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const variantStyles = {
  primary:
    "bg-[var(--color-gold)] text-slate-950 shadow-[0_18px_42px_rgba(240,179,35,0.35)] hover:-translate-y-0.5 hover:bg-[var(--color-gold-strong)]",
  secondary:
    "bg-[var(--color-blue)] text-white shadow-[0_18px_42px_rgba(11,47,107,0.2)] hover:-translate-y-0.5 hover:bg-[var(--color-blue-strong)]",
  ghost:
    "border border-slate-200 bg-white/80 text-slate-900 hover:-translate-y-0.5 hover:border-[var(--color-blue)] hover:text-[var(--color-blue)]",
} as const;

const sizeStyles = {
  sm: "h-11 px-4 text-sm",
  md: "h-12 px-5 text-sm sm:text-[15px]",
  lg: "h-14 px-6 text-base",
} as const;

export default function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition duration-200",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link aria-label={ariaLabel} className={classes} href={href} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const openInNewTab = href.startsWith("http");

  return (
    <a
      aria-label={ariaLabel}
      className={classes}
      href={href}
      onClick={onClick}
      rel={openInNewTab ? "noreferrer" : undefined}
      target={openInNewTab ? "_blank" : undefined}
    >
      {children}
    </a>
  );
}
