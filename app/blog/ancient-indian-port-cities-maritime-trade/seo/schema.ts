
const SITE_URL = "https://indiaheritagetravel.com";
const BLOG_PATH = "/blog/ancient-indian-port-cities-maritime-trade";
const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const PRIMARY_IMAGE_ID = `${BLOG_URL}#primaryimage`;
const WEBPAGE_ID = `${BLOG_URL}#webpage`;
const BREADCRUMB_ID = `${BLOG_URL}#breadcrumb`;
const ARTICLE_ID = `${BLOG_URL}#article`;

const BLOG_TITLE =
  "Ancient Indian Port Cities & Maritime Trade: A Heritage Guide";

const BLOG_DESCRIPTION =
  "Explore India's ancient port cities, maritime trade routes, historic trading centres and coastal heritage, from Lothal to Muziris and Arikamedu.";

const FEATURED_IMAGE =
  "https://res.cloudinary.com/dja5yspwr/image/upload/v1793181024/pexels-ibrahim-poonawala-53441506-11195186_x9zcfm.jpg";

// ============================================================
// ORGANIZATION SCHEMA
// ============================================================

const organizationSchema = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "India Heritage Travel",
  url: SITE_URL,
};

// ============================================================
// BREADCRUMB SCHEMA
// ============================================================

export const breadcrumbSchema = {
  "@type": "BreadcrumbList",
  "@id": BREADCRUMB_ID,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${SITE_URL}/blog`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Ancient Indian Port Cities and Maritime Trade",
      item: BLOG_URL,
    },
  ],
};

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
    "@id": WEBSITE_ID,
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

// ============================================================
// COMPLETE STRUCTURED DATA GRAPH
// ============================================================

export const pageSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    {
      "@type": "ImageObject",
      "@id": PRIMARY_IMAGE_ID,
      url: FEATURED_IMAGE,
      width: 1200,
      height: 630,
      caption:
        "Ancient Indian port cities and maritime trade routes connecting historic coastal trading centres",
    },
    breadcrumbSchema,
    {
      ...webPageSchema,
      "@context": undefined,
    },
    {
      ...articleSchema,
      "@context": undefined,
    },
  ],
};
