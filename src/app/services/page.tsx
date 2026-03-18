import BrandsSection from "@/components/brands-section";
import ContactSection from "@/components/contact-section";
import PageHero from "@/components/page-hero";
import ServicesGrid from "@/components/services-grid";
import WhyChooseUs from "@/components/why-choose-us";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description: siteContent.pageContent.services.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.services.description}
        eyebrow="Services"
        title={siteContent.pageContent.services.title}
      />
      <ServicesGrid />
      <WhyChooseUs />
      <BrandsSection />
      <ContactSection />
    </>
  );
}
