import { CheckCircle2 } from "lucide-react";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { iconMap } from "@/lib/icon-map";
import { toWhatsAppHref } from "@/lib/utils";

export default function SparePartsSection() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              description={siteContent.spareParts.description}
              eyebrow={siteContent.spareParts.eyebrow}
              title={siteContent.spareParts.title}
            />

            <ul className="mt-8 space-y-4">
              {siteContent.spareParts.categories.map((category) => (
                <li className="flex gap-3 text-sm leading-7 text-slate-600" key={category}>
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold-strong)]" />
                  <span>{category}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={toWhatsAppHref(
                  siteContent.business.whatsappPhone,
                  "Hi Brothers Automobiles, I need original spare parts support."
                )}
              >
                Ask for Parts on WhatsApp
              </ButtonLink>
              <ButtonLink href="/contact#contact-form" variant="ghost">
                Enquire for Availability
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {siteContent.spareParts.benefits.map((benefit) => {
              const Icon = iconMap[benefit.icon];

              return (
                <article
                  className="rounded-[1.9rem] border border-slate-200/80 bg-white/88 p-6 shadow-[0_22px_60px_rgba(8,25,58,0.08)]"
                  key={benefit.title}
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(11,47,107,0.08)] text-[var(--color-blue)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
