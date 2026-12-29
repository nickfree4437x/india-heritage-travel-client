
const SITE_URL = "https://indiaheritagetravel.com";
const BLOG_PATH = "/blog/ancient-indian-port-cities-maritime-trade";
const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PRIMARY_IMAGE_ID = `${BLOG_URL}#primaryimage`;
const WEBPAGE_ID = `${BLOG_URL}#webpage`;
const BREADCRUMB_ID = `${BLOG_URL}#breadcrumb`;
const ARTICLE_ID = `${BLOG_URL}#article`;

// Same title and description as metadata.ts
const BLOG_TITLE =
  "Ancient Indian Port Cities & Maritime Trade: A Heritage Guide";

const BLOG_DESCRIPTION =
  "Explore India's ancient port cities, maritime trade routes, historic trading centres and coastal heritage, from Lothal to Muziris and Arikamedu.";
  
// ============================================================
// ARTICLE SCHEMA
// ============================================================

export const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": ARTICLE_ID,

  headline: BLOG_TITLE,
  description: BLOG_DESCRIPTION,

  image: {
    "@id": PRIMARY_IMAGE_ID,
  },

  url: BLOG_URL,
  inLanguage: "en-IN",
  articleSection: "Indian Heritage and History",

  author: {
    "@type": "Organization",
    name: "India Heritage Travel",
    url: SITE_URL,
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
      name: "Lothal",
      sameAs: "https://whc.unesco.org/en/tentativelists/5918/",
    },
    {
      "@type": "Place",
      name: "Muziris",
      sameAs: "https://www.keralatourism.org/muziris",
    },
    {
      "@type": "Place",
      name: "Pattanam",
      sameAs:
        "https://www.keralatourism.org/muziris/historical-sites/pattanam",
    },
    {
      "@type": "Place",
      name: "Arikamedu",
      sameAs:
        "https://www.incredibleindia.gov.in/en/puducherry/puducherry/arikamedu",
    },
    {
      "@type": "Place",
      name: "Mahabalipuram",
      sameAs: "https://whc.unesco.org/en/list/249/",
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

};

// ============================================================
// WEBPAGE SCHEMA
// ============================================================

export const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": WEBPAGE_ID,

  url: BLOG_URL,
  name: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  inLanguage: "en-IN",

  isPartOf: {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "India Heritage Travel",
    url: SITE_URL,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  },

  publisher: {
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
};
