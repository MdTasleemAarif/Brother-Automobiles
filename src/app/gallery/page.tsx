import ContactSection from "@/components/contact-section";
import GallerySection from "@/components/gallery-section";
import PageHero from "@/components/page-hero";
import TestimonialsSection from "@/components/testimonials-section";
import { siteContent } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery",
  description: siteContent.pageContent.gallery.description,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        description={siteContent.pageContent.gallery.description}
        eyebrow="Gallery"
        title={siteContent.pageContent.gallery.title}
      />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
