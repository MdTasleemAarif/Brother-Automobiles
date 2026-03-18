import { ArrowRight } from "lucide-react";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { iconMap } from "@/lib/icon-map";

export default function ServicesGrid() {
  return (
    <section className="section-space" id="services">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="From multi-brand car service to accident repair, painting, claim help, and original spare parts, the workshop is structured to generate the right enquiry quickly."
          eyebrow="Services"
          title="Everything car owners usually need after a service issue, breakdown, or accident"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteContent.services.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <article
                className="group rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_22px_60px_rgba(8,25,58,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(8,25,58,0.12)]"
                key={service.title}
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(11,47,107,0.08)] text-[var(--color-blue)]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                <div className="mt-6">
                  <ButtonLink href="/contact#contact-form" variant="ghost">
                    <span className="inline-flex items-center gap-2">
                      Enquire Now
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </span>
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
