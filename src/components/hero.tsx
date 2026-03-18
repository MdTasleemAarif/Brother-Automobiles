import { ArrowRight, MessageCircleMore, PhoneCall } from "lucide-react";
import ButtonLink from "@/components/button-link";
import LeadForm from "@/components/lead-form";
import { siteContent } from "@/content/site-content";
import { toTelHref, toWhatsAppHref } from "@/lib/utils";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-10 sm:pb-16 sm:pt-14" id="home">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_12%_20%,rgba(240,179,35,0.24),transparent_26%),radial-gradient(circle_at_88%_12%,rgba(11,47,107,0.18),transparent_26%),linear-gradient(180deg,#fdfefe_0%,#edf4ff_100%)]" />
      <div className="absolute left-[-6rem] top-24 -z-10 h-56 w-56 rounded-full bg-[rgba(240,179,35,0.18)] blur-3xl animate-drift" />
      <div className="absolute right-[-4rem] top-12 -z-10 h-64 w-64 rounded-full bg-[rgba(11,47,107,0.14)] blur-3xl animate-drift-delayed" />

      <div className="container-shell grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div>
          <p className="inline-flex rounded-full border border-[rgba(11,47,107,0.12)] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-blue)]">
            {siteContent.hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-7xl">
            {siteContent.hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">
            {siteContent.hero.description}
          </p>
          <p className="mt-3 text-sm font-medium text-slate-500">
            {siteContent.hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#lead-form" size="lg">
              Get Free Estimate
            </ButtonLink>
            <ButtonLink
              href={toWhatsAppHref(
                siteContent.business.whatsappPhone,
                "Hi Brothers Automobiles, I need help with my car."
              )}
              size="lg"
              variant="secondary"
            >
              <span className="inline-flex items-center gap-2">
                <MessageCircleMore className="h-4 w-4" />
                WhatsApp Now
              </span>
            </ButtonLink>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
            <a
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2.5 font-semibold shadow-[0_16px_32px_rgba(8,25,58,0.06)] transition hover:-translate-y-0.5"
              href={toTelHref(siteContent.business.primaryPhone)}
            >
              <PhoneCall className="h-4 w-4 text-[var(--color-blue)]" />
              Call {siteContent.business.primaryPhone}
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2.5 font-semibold shadow-[0_16px_32px_rgba(8,25,58,0.06)] transition hover:-translate-y-0.5"
              href="/contact"
            >
              <ArrowRight className="h-4 w-4 text-[var(--color-blue)]" />
              View Branches
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {siteContent.hero.trustBadges.map((badge) => (
              <li
                className="rounded-full border border-[rgba(11,47,107,0.08)] bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 shadow-[0_10px_24px_rgba(8,25,58,0.04)]"
                key={badge}
              >
                {badge}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {siteContent.hero.stats.map((item) => (
              <div
                className="rounded-[1.75rem] border border-white/70 bg-white/88 p-5 shadow-[0_20px_50px_rgba(8,25,58,0.08)]"
                key={item.label}
              >
                <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-blue)]">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="mb-4 flex flex-wrap gap-3">
            {siteContent.hero.quickHighlights.map((item) => (
              <span
                className="rounded-full bg-[rgba(240,179,35,0.16)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-blue)]"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
          <LeadForm className="relative z-10" formId="lead-form" />
        </div>
      </div>
    </section>
  );
}
