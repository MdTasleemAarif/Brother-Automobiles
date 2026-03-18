import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";

export default function BrandsSection() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="If a customer does not see their brand listed, the enquiry form and contact actions still make it easy to ask before visiting."
          eyebrow="Supported Brands"
          title="Multi-brand support for popular cars in Visakhapatnam"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {siteContent.brands.map((brand) => (
            <div
              className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 px-5 py-5 text-center text-base font-semibold text-slate-800 shadow-[0_16px_44px_rgba(8,25,58,0.06)] transition hover:-translate-y-1 hover:text-[var(--color-blue)]"
              key={brand}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
