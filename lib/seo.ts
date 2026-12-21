import type { Metadata } from "next";
import { company, pillars } from "@/data/site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || company.url).replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

/** Page-level metadata with canonical URL, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** When true, the title is used as-is instead of "Title | Ideasphere". */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${company.name}`;
  // Re-declared per page because a page-level openGraph object replaces the
  // root one (including the generated /opengraph-image).
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${company.name}: ${company.tagline}` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/* ------------------------------ Structured data ------------------------------ */

export const organizationId = `${siteUrl}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/brand/ideasphere-app-icon.png`,
    slogan: company.tagline,
    description: company.oneLiner,
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: company.email,
      telephone: company.phone,
      availableLanguage: ["English", "Hindi"],
    },
    knowsAbout: [
      "AI automation",
      "AI agents",
      "Business process automation",
      "SaaS development",
      "MVP development",
      "Web application development",
      "B2B marketing",
      "Generative Engine Optimization",
      "Performance marketing",
      "Digital transformation",
    ],
    makesOffer: pillars.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: p.name, url: absoluteUrl(`/solutions/${p.slug}`) },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    publisher: { "@id": organizationId },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
