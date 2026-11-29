import type { Metadata } from "next";

import { getBookingUrl } from "./booking";
import {
  ASSETS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "./constants";

const defaultTitle = `Video Editing for Founders & Podcasters | ${SITE_NAME}`;

export function getSiteMetadata(): Metadata {
  const ogImageUrl = new URL(ASSETS.ogImage, SITE_URL).href;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "business",
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName: SITE_NAME,
      title: defaultTitle,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — video editing for founders and podcasters`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: SITE_DESCRIPTION,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/fav.png", type: "image/png" },
      ],
      apple: "/apple-icon.png",
    },
  };
}

export function getOrganizationJsonLd() {
  const sameAs = SOCIAL_LINKS.map((link) => link.href);
  const bookingUrl = getBookingUrl({ placement: "schema" });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: new URL(ASSETS.logo, SITE_URL).href,
        image: new URL(ASSETS.ogImage, SITE_URL).href,
        sameAs,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: CONTACT_EMAIL,
          telephone: CONTACT_PHONE,
          url: bookingUrl,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#content-studio`,
        name: "Video editing and content repurposing",
        description: SITE_DESCRIPTION,
        url: `${SITE_URL}/#section_process`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: {
          "@type": "Place",
          name: "Worldwide",
        },
        serviceType: [
          "Short-form video editing",
          "Long-form video editing",
          "Podcast video editing",
          "Content repurposing",
        ],
        audience: {
          "@type": "Audience",
          audienceType: "Founders, podcasters, and experts",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#professional-service`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        image: new URL(ASSETS.ogImage, SITE_URL).href,
        areaServed: "Worldwide",
        priceRange: "$$$",
        serviceType: "Video production and editing",
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Content Studio",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@id": `${SITE_URL}/#content-studio`,
              },
            },
          ],
        },
      },
    ],
  };
}

export function getFaqJsonLd(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}