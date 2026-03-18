import AboutPreview from "@/components/about-preview";
import BrandsSection from "@/components/brands-section";
import BranchesSection from "@/components/branches-section";
import ContactSection from "@/components/contact-section";
import FAQSection from "@/components/faq-section";
import GallerySection from "@/components/gallery-section";
import Hero from "@/components/hero";
import InsuranceClaimsSection from "@/components/insurance-claims-section";
import ServicesGrid from "@/components/services-grid";
import TestimonialsSection from "@/components/testimonials-section";
import WhyChooseUs from "@/components/why-choose-us";
import { buildLocalBusinessSchema } from "@/lib/seo";

export default function Home() {
  const localBusinessSchema = buildLocalBusinessSchema();

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        type="application/ld+json"
      />
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <InsuranceClaimsSection />
      <BrandsSection />
      <GallerySection />
      <TestimonialsSection />
      <BranchesSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
