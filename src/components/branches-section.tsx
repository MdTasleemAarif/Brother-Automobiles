import Image from "next/image";
import { Clock3, MapPinned, MessageCircleMore, PhoneCall } from "lucide-react";
import ButtonLink from "@/components/button-link";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { toTelHref, toWhatsAppHref } from "@/lib/utils";

export default function BranchesSection() {
  return (
    <section className="section-space" id="branches">
      <div className="container-shell">
        <SectionHeading
          align="center"
          description="Multiple branch cards help customers choose the closest contact point and also make the business look established and easier to trust."
          eyebrow="Branches"
          title="Workshop and support locations across Visakhapatnam"
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {siteContent.branches.map((branch) => (
            <article
              className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-[0_22px_60px_rgba(8,25,58,0.08)]"
              key={branch.name}
            >
              <div className="relative mb-6 h-52 overflow-hidden rounded-[1.5rem]">
                <Image
                  alt={branch.alt}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1280px) 100vw, 33vw"
                  src={branch.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,24,52,0.06)_0%,rgba(7,24,52,0.56)_100%)]" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/88 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-blue)]">
                  Representative branch image
                </div>
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                {branch.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{branch.focus}</p>

              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPinned className="mt-1 h-4 w-4 shrink-0 text-[var(--color-blue)]" />
                  <p>{branch.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-1 h-4 w-4 shrink-0 text-[var(--color-blue)]" />
                  <p>{branch.timing}</p>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-[var(--color-blue)]" />
                  <a className="font-semibold text-slate-900" href={toTelHref(branch.phone)}>
                    {branch.phone}
                  </a>
                </div>
              </div>

              <p className="mt-5 text-xs leading-6 text-slate-500">
                Replace this representative image with the actual storefront or workshop photo for
                this branch when available.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <ButtonLink href={toTelHref(branch.phone)} size="sm" variant="ghost">
                  Call
                </ButtonLink>
                <ButtonLink href={branch.mapsUrl} size="sm" variant="secondary">
                  Get Directions
                </ButtonLink>
                <ButtonLink
                  href={toWhatsAppHref(
                    branch.phone,
                    `Hi Brothers Automobiles, I want help from ${branch.name}.`
                  )}
                  size="sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircleMore className="h-4 w-4" />
                    WhatsApp
                  </span>
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
