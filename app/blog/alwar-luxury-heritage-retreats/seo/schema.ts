
 // ============================================
 // CONSTANTS
 // ============================================
const SITE_URL = "https://indiaheritagetravel.com";
const BLOG_PATH = "/blog/alwar-luxury-heritage-retreats";
const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;

const ARTICLE_ID = `${BLOG_URL}#article`;
const WEBPAGE_ID = `${BLOG_URL}#webpage`;
const ALWAR_ENTITY_ID = `${BLOG_URL}#alwar`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const FEATURED_IMAGE =
  "https://res.cloudinary.com/dja5yspwr/image/upload/v1791786064/pexels-jatin-chaudhary-820545799-34548994_bizxlx.jpg";

const BLOG_TITLE =
  "Alwar Heritage Hotels & Luxury Stays Guide";

const BLOG_DESCRIPTION =
  "Explore Alwar's heritage hotels, royal palaces and luxury stays, with travel tips and a practical itinerary.";

// Confirm these dates against the actual article publication
// and meaningful content update history before publishing.
const DATE_PUBLISHED = "2026-10-12";
const DATE_MODIFIED = "2026-12-27";

// ============================================
// DESTINATION ENTITY
// ============================================
const alwarDestinationEntity = {
  "@type": "TouristDestination",
  "@id": ALWAR_ENTITY_ID,
  name: "Alwar, Rajasthan",
  description:
    "Alwar is a Rajasthan destination known for historic palaces, heritage stays, Aravalli landscapes and access to Sariska Tiger Reserve.",
  containedInPlace: {
    "@type": "AdministrativeArea",
    name: "Rajasthan",
    containedInPlace: {
      "@type": "Country",
      name: "India",
    },
  },
};

// ============================================
// ARTICLE SCHEMA
// ============================================
export const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": ARTICLE_ID,
  url: BLOG_URL,
  headline: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  image: [FEATURED_IMAGE],
  inLanguage: "en",
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,

  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": WEBPAGE_ID,
  },

  author: {
    "@type": "Person",
    name: "Isha",
    worksFor: {
      "@id": ORGANIZATION_ID,
    },
  },

  publisher: {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "India Heritage Travel",
    url: SITE_URL,
  },

  articleSection: "Rajasthan Travel",
  about: alwarDestinationEntity,

  keywords: [
    "Alwar luxury heritage hotels",
    "heritage hotels in Alwar",
    "Alwar heritage stays",
    "Alwar palace hotels",
    "Siliserh Lake Palace",
    "Hill Fort Kesroli",
    "Tijara Fort Palace",
    "Amanbagh",
    "Sariska Tiger Reserve",
    "Bala Quila",
  ],
};

// ============================================
// WEBPAGE SCHEMA
// ============================================
export const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": WEBPAGE_ID,
  url: BLOG_URL,
  name: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  inLanguage: "en",
  datePublished: DATE_PUBLISHED,
  dateModified: DATE_MODIFIED,

  isPartOf: {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "India Heritage Travel",
  },

  mainEntity: {
    "@id": ARTICLE_ID,
  },

  primaryImageOfPage: {
    "@type": "ImageObject",
    url: FEATURED_IMAGE,
  },

  about: {
    "@id": ALWAR_ENTITY_ID,
  },
};
