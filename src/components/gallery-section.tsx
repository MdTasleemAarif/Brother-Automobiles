import Image from "next/image";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { toWhatsAppHref } from "@/lib/utils";

export default function GallerySection() {
  return (
    <section className="section-space" id="gallery">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="Representative free-source workshop images are now added so the gallery feels more credible on first launch. Replace them later with your own before-and-after jobs for stronger proof."
          eyebrow="Before / After Gallery"
          title="Show repair quality, paint work, and delivery-ready finish"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {siteContent.gallery.map((item) => (
            <article
              className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/90 shadow-[0_22px_60px_rgba(8,25,58,0.08)]"
              key={item.title}
            >
              <div className="relative h-72">
                <Image
                  alt={item.alt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  src={item.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,24,52,0.02)_0%,rgba(7,24,52,0.14)_35%,rgba(7,24,52,0.76)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5">
                  <span className="rounded-full bg-white/86 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700">
                    Before: {item.beforeLabel}
                  </span>
                  <span className="rounded-full bg-[rgba(240,179,35,0.92)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-950">
                    After: {item.afterLabel}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonLink
            href={toWhatsAppHref(
              siteContent.business.whatsappPhone,
              "Hi Brothers Automobiles, I want to send photos of my car for an estimate."
            )}
            size="lg"
            variant="secondary"
          >
            Send Car Photos on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
