import { CheckCircle2 } from "lucide-react";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { toWhatsAppHref } from "@/lib/utils";

export default function InsuranceClaimsSection() {
  return (
    <section className="section-space" id="insurance">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,#071834_0%,#0d356e_56%,#144a98_100%)] px-6 py-10 text-white shadow-[0_36px_90px_rgba(8,25,58,0.28)] sm:px-10 lg:px-14 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <SectionHeading
                description={siteContent.insuranceClaims.description}
                eyebrow={siteContent.insuranceClaims.eyebrow}
                inverse
                title={siteContent.insuranceClaims.title}
              />

              <ul className="mt-8 space-y-4">
                {siteContent.insuranceClaims.bullets.map((bullet) => (
                  <li className="flex gap-3 text-sm leading-7 text-white/78" key={bullet}>
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink
                  href={toWhatsAppHref(
                    siteContent.business.whatsappPhone,
                    "Hi Brothers Automobiles, I need claim support for an accident repair."
                  )}
                >
                  Talk to Claim Support
                </ButtonLink>
                <ButtonLink href="/contact#contact-form" variant="ghost">
                  Request Accident Inspection
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {siteContent.insuranceClaims.steps.map((step, index) => (
                <article
                  className="rounded-[1.9rem] border border-white/12 bg-white/8 p-6 backdrop-blur"
                  key={step.title}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)]">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/76">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
