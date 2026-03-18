import type { Metadata } from "next";
import { siteContent } from "@/content/site-content";

const baseUrl = new URL(siteContent.business.seo.siteUrl);

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export const defaultMetadata: Metadata = {
  metadataBase: baseUrl,
  title: siteContent.business.seo.title,
  description: siteContent.business.seo.description,
  keywords: [...siteContent.business.seo.keywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: siteContent.business.seo.title,
    description: siteContent.business.seo.description,
    siteName: siteContent.business.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.business.seo.title,
    description: siteContent.business.seo.description,
  },
};

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: MetadataInput): Metadata {
  const fullTitle = `${title} | ${siteContent.business.name}`;

  return {
    metadataBase: baseUrl,
    title: fullTitle,
    description,
    keywords: [...siteContent.business.seo.keywords, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      siteName: siteContent.business.name,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildLocalBusinessSchema() {
  const organizationId = `${siteContent.business.seo.siteUrl}/#organization`;
  const websiteId = `${siteContent.business.seo.siteUrl}/#website`;
  const localBusinessId = `${siteContent.business.seo.siteUrl}/#localbusiness`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteContent.business.name,
        url: siteContent.business.seo.siteUrl,
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteContent.business.name,
        url: siteContent.business.seo.siteUrl,
        email: siteContent.business.email,
        telephone: `+91${siteContent.business.primaryPhone}`,
      },
      {
        "@type": "AutoRepair",
        "@id": localBusinessId,
        name: siteContent.business.name,
        description: siteContent.business.seo.description,
        url: siteContent.business.seo.siteUrl,
        email: siteContent.business.email,
        telephone: `+91${siteContent.business.primaryPhone}`,
        areaServed: siteContent.business.serviceAreas.map((area) => ({
          "@type": "City",
          name: area,
        })),
        address: {
          "@type": "PostalAddress",
          streetAddress: siteContent.business.primaryAddress,
          addressLocality: siteContent.business.city,
          addressRegion: siteContent.business.region,
          addressCountry: siteContent.business.country,
        },
        department: siteContent.branches.map((branch) => ({
          "@type": "AutoRepair",
          name: `${siteContent.business.name} - ${branch.name}`,
          telephone: `+91${branch.phone}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: branch.address,
            addressLocality: siteContent.business.city,
            addressRegion: siteContent.business.region,
            postalCode: branch.postalCode,
            addressCountry: siteContent.business.country,
          },
          hasMap: branch.mapsUrl,
        })),
      },
    ],
  };
}
