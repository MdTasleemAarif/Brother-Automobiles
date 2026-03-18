import Link from "next/link";
import { MessageCircleMore, PhoneCall } from "lucide-react";
import { siteContent } from "@/content/site-content";
import { toTelHref, toWhatsAppHref } from "@/lib/utils";

export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4 md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 overflow-hidden rounded-full border border-white/70 bg-[rgba(6,21,45,0.94)] shadow-[0_24px_50px_rgba(8,25,58,0.35)] backdrop-blur">
        <a
          className="flex min-h-14 flex-col items-center justify-center gap-1 border-r border-white/10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          href={toTelHref(siteContent.business.primaryPhone)}
        >
          <PhoneCall className="h-4 w-4" />
          Call
        </a>
        <a
          className="flex min-h-14 flex-col items-center justify-center gap-1 border-r border-white/10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
          href={toWhatsAppHref(
            siteContent.business.whatsappPhone,
            "Hi Brothers Automobiles, I need a quick quote."
          )}
          rel="noreferrer"
          target="_blank"
        >
          <MessageCircleMore className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-[var(--color-gold)] text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-950"
          href="/#lead-form"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );
}
