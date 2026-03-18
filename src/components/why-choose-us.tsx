import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { iconMap } from "@/lib/icon-map";

export default function WhyChooseUs() {
  return (
    <section className="section-space bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,rgba(235,243,255,0.82)_100%)]">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="The website is built around the reasons local car owners choose a garage quickly: confidence, convenience, repair capability, and direct communication."
          eyebrow="Why Choose Us"
          title="Trust signals that help customers decide faster"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {siteContent.whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <article
                className="rounded-[1.85rem] border border-white/80 bg-white/88 p-6 shadow-[0_20px_55px_rgba(8,25,58,0.08)]"
                key={item.title}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(240,179,35,0.14)] text-[var(--color-blue)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
