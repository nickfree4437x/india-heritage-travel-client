import { BLOG_AUTHORS } from "@/src/common/seo/authors";
import { faqs } from "../sections/faq-section/faqData";

export const CANONICAL_URL =
  "https://indiaheritagetravel.com/blog/ajanta-and-ellora-caves-guide";

const ORGANIZATION_ID = "https://indiaheritagetravel.com/#organization";
const PRIMARY_IMAGE_ID = `${CANONICAL_URL}#primaryimage`;
const WEBPAGE_ID = `${CANONICAL_URL}#webpage`;
const BREADCRUMB_ID = `${CANONICAL_URL}#breadcrumb`;
const ARTICLE_ID = `${CANONICAL_URL}#article`;
const FAQ_ID = `${CANONICAL_URL}#faq`;

export const pageSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "India Heritage Travel",
      url: "https://indiaheritagetravel.com",
    },
    BLOG_AUTHORS.isha,
    {
      "@type": "ImageObject",
      "@id": PRIMARY_IMAGE_ID,
      url: "https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg",
      width: 1200,
      height: 630,
      caption:
        "Ancient Buddhist murals in Ajanta Caves, UNESCO World Heritage Site, Maharashtra, India",
    },
    {
      "@type": "BreadcrumbList",
      "@id": BREADCRUMB_ID,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://indiaheritagetravel.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://indiaheritagetravel.com/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ajanta & Ellora Caves Guide",
          item: CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": WEBPAGE_ID,
      url: CANONICAL_URL,
      name: "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary",
      description:
        "Your Ajanta and Ellora Caves guide: which caves matter, what tickets cost, why Ajanta and Ellora close on different days, and how to see both in two days.",
      inLanguage: "en-IN",
      isPartOf: {
        "@id": ORGANIZATION_ID,
      },
      primaryImageOfPage: {
        "@id": PRIMARY_IMAGE_ID,
      },
      breadcrumb: {
        "@id": BREADCRUMB_ID,
      },
      mainEntity: {
        "@id": ARTICLE_ID,
      },
      datePublished: "2026-07-09",
      dateModified: "2026-12-03",
    },
    {
      "@type": "BlogPosting",
      "@id": ARTICLE_ID,
      headline:
        "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary",
      description:
        "Your Ajanta and Ellora Caves guide: which caves matter, what tickets cost, why Ajanta and Ellora close on different days, and how to see both in two days.",
      image: {
        "@id": PRIMARY_IMAGE_ID,
      },
      datePublished: "2026-07-09",
      dateModified: "2026-12-03",
      inLanguage: "en-IN",
      author: {
        "@id": BLOG_AUTHORS.isha["@id"],
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      mainEntityOfPage: {
        "@id": WEBPAGE_ID,
      },
      about: [
        {
          "@type": "Place",
          name: "Ajanta Caves",
          sameAs: "https://whc.unesco.org/en/list/242/",
        },
        {
          "@type": "Place",
          name: "Ellora Caves",
          sameAs: "https://whc.unesco.org/en/list/243/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};
