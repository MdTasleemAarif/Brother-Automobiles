import BrandsSection from "@/components/brands-section";
import ContactSection from "@/components/contact-section";
import PageHero from "@/components/page-hero";
import SparePartsSection from "@/components/spare-parts-section";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Spare Parts",
  description: siteContent.pageContent.spareParts.description,
  path: "/spare-parts",
});

export default function SparePartsPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.spareParts.description}
        eyebrow="Spare Parts"
        title={siteContent.pageContent.spareParts.title}
      />
      <SparePartsSection />
      <BrandsSection />
      <ContactSection />
    </>
  );
}
