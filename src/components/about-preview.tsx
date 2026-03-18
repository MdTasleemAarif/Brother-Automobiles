import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { iconMap } from "@/lib/icon-map";

type AboutPreviewProps = {
  expanded?: boolean;
};

export default function AboutPreview({ expanded = false }: AboutPreviewProps) {
  return (
    <section className="section-space" id="about">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <SectionHeading
            description={siteContent.about.description}
            eyebrow={siteContent.about.eyebrow}
            title={siteContent.about.title}
          />

          <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
            {siteContent.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/about" variant="secondary">
              Learn More
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Talk to the Team
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-[rgba(11,47,107,0.08)] shadow-[0_32px_80px_rgba(8,25,58,0.22)]">
            <Image
              alt={siteContent.about.visualImage.alt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              src={siteContent.about.visualImage.src}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,24,52,0.14)_0%,rgba(7,24,52,0.82)_70%,rgba(7,24,52,0.94)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-gold)]">
                Representative Workshop Image
              </p>
              <h3 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">
                Real service-bay visuals help the business feel credible before the first call
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78">
                {siteContent.about.visualNote}
              </p>

              <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                {siteContent.hero.stats.map((item) => (
                  <div
                    className="rounded-2xl border border-white/12 bg-white/8 px-4 py-4 backdrop-blur"
                    key={item.label}
                  >
                    <p className="text-3xl font-semibold tracking-[-0.04em] text-[var(--color-gold)]">
                      {item.value}
                    </p>
                    <p className="mt-2 text-xs leading-6 text-white/72">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteContent.about.highlights
              .slice(0, expanded ? siteContent.about.highlights.length : 4)
              .map((item) => {
                const Icon = iconMap[item.icon];

                return (
                  <div
                    className="rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-5 shadow-[0_20px_50px_rgba(8,25,58,0.08)]"
                    key={item.title}
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(11,47,107,0.08)] text-[var(--color-blue)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-blue)]">
                      Trusted local support
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
