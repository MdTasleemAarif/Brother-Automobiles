import BranchesSection from "@/components/branches-section";
import ContactSection from "@/components/contact-section";
import FAQSection from "@/components/faq-section";
import PageHero from "@/components/page-hero";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: siteContent.pageContent.contact.description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.contact.description}
        eyebrow="Contact Us"
        title={siteContent.pageContent.contact.title}
      />
      <BranchesSection />
      <ContactSection />
      <FAQSection />
    </>
  );
}
