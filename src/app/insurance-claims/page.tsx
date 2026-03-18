import ContactSection from "@/components/contact-section";
import FAQSection from "@/components/faq-section";
import InsuranceClaimsSection from "@/components/insurance-claims-section";
import PageHero from "@/components/page-hero";
import TestimonialsSection from "@/components/testimonials-section";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insurance Claims",
  description: siteContent.pageContent.insuranceClaims.description,
  path: "/insurance-claims",
});

export default function InsuranceClaimsPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.insuranceClaims.description}
        eyebrow="Insurance Claim Support"
        title={siteContent.pageContent.insuranceClaims.title}
      />
      <InsuranceClaimsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
