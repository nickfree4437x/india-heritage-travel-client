
import { BLOG_AUTHORS } from "@/src/common/seo/authors";
import { faqs } from "../sections/faq-section/faqData";

export const CANONICAL_URL =
  "https://indiaheritagetravel.com/blog/ancient-indian-port-cities-maritime-trade";

const ORGANIZATION_ID = "https://indiaheritagetravel.com/#organization";
const PRIMARY_IMAGE_ID = `${CANONICAL_URL}#primaryimage`;
const WEBPAGE_ID = `${CANONICAL_URL}#webpage`;
const BREADCRUMB_ID = `${CANONICAL_URL}#breadcrumb`;
const ARTICLE_ID = `${CANONICAL_URL}#article`;
const FAQ_ID = `${CANONICAL_URL}#faq`;

const PAGE_TITLE =
  "Ancient Indian Port Cities & Maritime Trade: A Heritage Guide";

const PAGE_DESCRIPTION =
  "Explore India's ancient port cities, maritime trade routes, historic trading centres and coastal heritage, from Lothal to Muziris and Arikamedu.";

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
      url: "https://res.cloudinary.com/dja5yspwr/image/upload/v1793181024/pexels-ibrahim-poonawala-53441506-11195186_x9zcfm.jpg",
      width: 1200,
      height: 630,
      caption:
        "Ancient Indian port cities and maritime trade routes connecting historic coastal trading centres",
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
          name: "Ancient Indian Port Cities and Maritime Trade",
          item: CANONICAL_URL,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": WEBPAGE_ID,
      url: CANONICAL_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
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
    },
    {
      "@type": "BlogPosting",
      "@id": ARTICLE_ID,
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      image: {
        "@id": PRIMARY_IMAGE_ID,
      },
      inLanguage: "en-IN",
      author: BLOG_AUTHORS.isha,
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      mainEntityOfPage: {
        "@id": WEBPAGE_ID,
      },
      about: [
        {
          "@type": "Place",
          name: "Lothal",
          sameAs: "https://whc.unesco.org/en/tentativelists/5918/",
        },
        {
          "@type": "Place",
          name: "Muziris",
        },
        {
          "@type": "Place",
          name: "Pattanam",
        },
        {
          "@type": "Place",
          name: "Arikamedu",
        },
        {
          "@type": "Place",
          name: "Kaveripattinam",
        },
        {
          "@type": "Place",
          name: "Tamralipta",
        },
        {
          "@type": "Place",
          name: "Bharuch",
        },
        {
          "@type": "Place",
          name: "Sopara",
        },
        {
          "@type": "Thing",
          name: "Ancient Indian Maritime Trade",
        },
        {
          "@type": "Thing",
          name: "Indian Ocean Trade Routes",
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
