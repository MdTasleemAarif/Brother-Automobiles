import AboutPreview from "@/components/about-preview";
import BranchesSection from "@/components/branches-section";
import ContactSection from "@/components/contact-section";
import PageHero from "@/components/page-hero";
import TestimonialsSection from "@/components/testimonials-section";
import WhyChooseUs from "@/components/why-choose-us";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteContent.pageContent.about.title,
  description: siteContent.pageContent.about.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.about.description}
        eyebrow="About Us"
        title={siteContent.pageContent.about.title}
      />
      <AboutPreview expanded />
      <WhyChooseUs />
      <TestimonialsSection />
      <BranchesSection />
      <ContactSection />
    </>
  );
}
