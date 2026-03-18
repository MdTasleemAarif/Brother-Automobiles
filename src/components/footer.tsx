import Link from "next/link";
import { Mail, MapPinned, PhoneCall } from "lucide-react";
import BrandLogo from "@/components/brand-logo";
import { siteContent } from "@/content/site-content";
import { toTelHref } from "@/lib/utils";

export default function Footer() {
  const phoneList = [siteContent.business.primaryPhone, ...siteContent.business.alternatePhones];

  return (
    <footer className="border-t border-white/60 bg-[var(--color-ink)] pb-28 pt-16 text-white md:pb-12">
      <div className="container-shell grid gap-12 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo className="border-white/15 shadow-none" size="md" />
            <div>
              <p className="text-lg font-semibold">{siteContent.business.name}</p>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                {siteContent.business.tagline}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/72">
            {siteContent.footer.about}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {siteContent.footer.quickLinks.map((link) => (
              <li key={link.href}>
                <Link className="transition hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
            Services
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {siteContent.footer.serviceLinks.map((link) => (
              <li key={link.label}>
                <Link className="transition hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
            Contact
          </h3>
          <div className="mt-4 space-y-4 text-sm text-white/75">
            <div className="flex items-start gap-3">
              <MapPinned className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold)]" />
              <p>{siteContent.business.primaryAddress}</p>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold)]" />
              <a className="transition hover:text-white" href={`mailto:${siteContent.business.email}`}>
                {siteContent.business.email}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <PhoneCall className="mt-1 h-4 w-4 shrink-0 text-[var(--color-gold)]" />
              <div className="space-y-2">
                {phoneList.map((phone) => (
                  <a
                    className="block transition hover:text-white"
                    href={toTelHref(phone)}
                    key={phone}
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-shell mt-12 border-t border-white/10 pt-6 text-sm text-white/55">
        <p>
          Copyright {new Date().getFullYear()} {siteContent.business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
