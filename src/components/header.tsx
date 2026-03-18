"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircleMore, PhoneCall, X } from "lucide-react";
import BrandLogo from "@/components/brand-logo";
import ButtonLink from "@/components/button-link";
import { siteContent } from "@/content/site-content";
import { cn, toTelHref, toWhatsAppHref } from "@/lib/utils";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = toWhatsAppHref(
    siteContent.business.whatsappPhone,
    "Hi Brothers Automobiles, I need help with my car."
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-white/60 bg-white/88 shadow-[0_18px_40px_rgba(8,25,58,0.08)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="container-shell flex min-h-20 items-center justify-between gap-4">
        <Link className="flex items-center gap-3" href="/">
          <BrandLogo priority />
          <span className="min-w-0">
            <span className="block truncate text-base font-semibold text-slate-950 sm:text-lg">
              {siteContent.business.name}
            </span>
            <span className="block truncate text-xs font-medium uppercase tracking-[0.22em] text-slate-500">
              {siteContent.business.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {siteContent.navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-semibold transition",
                  isActive ? "text-[var(--color-blue)]" : "text-slate-700 hover:text-slate-950"
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={toTelHref(siteContent.business.primaryPhone)} variant="ghost">
            Call Now
          </ButtonLink>
          <ButtonLink href={whatsappHref} variant="secondary">
            WhatsApp
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            aria-label="Call Brothers Automobiles"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-900"
            href={toTelHref(siteContent.business.primaryPhone)}
          >
            <PhoneCall className="h-4 w-4" />
          </a>
          <button
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-blue)] text-white shadow-[0_16px_30px_rgba(11,47,107,0.2)]"
            onClick={() => setIsMenuOpen((current) => !current)}
            type="button"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-slate-200 bg-white/96 shadow-[0_26px_44px_rgba(8,25,58,0.12)] backdrop-blur xl:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {siteContent.navigation.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-[rgba(11,47,107,0.08)] text-[var(--color-blue)]"
                      : "text-slate-800 hover:bg-slate-50"
                  )}
                  href={item.href}
                  key={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="grid gap-3 pt-3 sm:grid-cols-2">
              <ButtonLink
                href={toTelHref(siteContent.business.primaryPhone)}
                onClick={() => setIsMenuOpen(false)}
                variant="ghost"
              >
                <span className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" />
                  Call Now
                </span>
              </ButtonLink>
              <ButtonLink href={whatsappHref} onClick={() => setIsMenuOpen(false)} variant="secondary">
                <span className="inline-flex items-center gap-2">
                  <MessageCircleMore className="h-4 w-4" />
                  WhatsApp
                </span>
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
