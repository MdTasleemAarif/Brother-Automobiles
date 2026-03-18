import { Clock3, Mail, MapPinned, MessageCircleMore, PhoneCall } from "lucide-react";
import ButtonLink from "@/components/button-link";
import LeadForm from "@/components/lead-form";
import SectionHeading from "@/components/section-heading";
import { siteContent } from "@/content/site-content";
import { toTelHref, toWhatsAppHref } from "@/lib/utils";

export default function ContactSection() {
  const phoneList = [siteContent.business.primaryPhone, ...siteContent.business.alternatePhones];

  return (
    <section className="section-space" id="contact">
      <div className="container-shell">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[2.3rem] bg-[linear-gradient(135deg,#071834_0%,#0b2f6b_48%,#164c97_100%)] p-7 text-white shadow-[0_32px_80px_rgba(8,25,58,0.22)] sm:p-9">
            <SectionHeading
              description={siteContent.contact.description}
              eyebrow="Contact"
              inverse
              title={siteContent.contact.title}
            />

            <div className="mt-8 grid gap-4">
              <ContactCard
                icon={<PhoneCall className="h-5 w-5" />}
                title="Phone Numbers"
              >
                <div className="space-y-2">
                  {phoneList.map((phone) => (
                    <a className="block font-semibold text-white" href={toTelHref(phone)} key={phone}>
                      {phone}
                    </a>
                  ))}
                </div>
              </ContactCard>

              <ContactCard icon={<Mail className="h-5 w-5" />} title="Email">
                <a className="font-semibold text-white" href={`mailto:${siteContent.business.email}`}>
                  {siteContent.business.email}
                </a>
              </ContactCard>

              <ContactCard icon={<Clock3 className="h-5 w-5" />} title="Working Hours">
                <div className="space-y-2 text-white/78">
                  {siteContent.business.workingHours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </ContactCard>

              <ContactCard icon={<MapPinned className="h-5 w-5" />} title="Address">
                <p className="text-white/78">{siteContent.business.primaryAddress}</p>
              </ContactCard>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={toTelHref(siteContent.business.primaryPhone)} variant="ghost">
                Call Now
              </ButtonLink>
              <ButtonLink
                href={toWhatsAppHref(
                  siteContent.business.whatsappPhone,
                  "Hi Brothers Automobiles, I need service support."
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircleMore className="h-4 w-4" />
                  WhatsApp
                </span>
              </ButtonLink>
              <ButtonLink href={siteContent.branches[0].mapsUrl} variant="secondary">
                Get Directions
              </ButtonLink>
            </div>

            <div className="mt-8 rounded-[1.8rem] border border-white/12 bg-white/8 p-5 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-gold)]">
                {siteContent.contact.mapPlaceholderTitle}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/78">
                {siteContent.contact.mapPlaceholderDescription}
              </p>
            </div>
          </div>

          <LeadForm
            className="h-fit"
            description="Use the form for service, mechanical repair, insurance claim help, spare parts, or accident inspection requests."
            formId="contact-form"
            title="Get a callback or estimate"
          />
        </div>
      </div>
    </section>
  );
}

type ContactCardProps = {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
};

function ContactCard({ icon, title, children }: ContactCardProps) {
  return (
    <div className="rounded-[1.6rem] border border-white/12 bg-white/8 p-5 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[var(--color-gold)]">
          {icon}
        </span>
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <div className="mt-4 text-sm leading-7 text-white/78">{children}</div>
    </div>
  );
}
