
import type { Metadata } from "next";

// ============================================================
// ANCIENT INDIAN PORT CITIES BLOG METADATA
// ============================================================

const SITE_URL = "https://indiaheritagetravel.com";
const BLOG_PATH = "/blog/ancient-indian-port-cities-maritime-trade";
const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;

const BLOG_TITLE =
  "Ancient Indian Port Cities & Maritime Trade: A Heritage Guide";

const BLOG_DESCRIPTION =
  "Explore India's ancient port cities, maritime trade routes, historic trading centres and coastal heritage, from Lothal to Muziris and Arikamedu.";

const FEATURED_IMAGE =
  "https://res.cloudinary.com/dja5yspwr/image/upload/v1793181024/pexels-ibrahim-poonawala-53441506-11195186_x9zcfm.jpg";

const FEATURED_IMAGE_ALT =
  "Ancient Indian port cities and maritime trade routes connecting historic coastal trading centres";

export const metadata: Metadata = {
  // ----- BASE -----
  metadataBase: new URL(SITE_URL),
  applicationName: "India Heritage Travel",
  referrer: "origin-when-cross-origin",

  // ----- FORMAT DETECTION -----
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  // ----- BASIC SEO -----
  title: {
    absolute: BLOG_TITLE,
  },

  description: BLOG_DESCRIPTION,

  keywords: [
    // Primary keyword
    "ancient Indian port cities and maritime trade",

    // Core maritime trade intent
    "ancient Indian port cities",
    "maritime trade in ancient India",
    "ancient seaports of India",
    "ancient Indian maritime history",
    "Indian Ocean trade routes",
    "ancient maritime trade networks",
    "monsoon winds and maritime trade",
    "ancient Indian trade routes",
    "spice trade in ancient India",
    "Roman trade with India",

    // Ancient ports and archaeological sites
    "Lothal ancient port",
    "Muziris ancient port",
    "Pattanam archaeological site",
    "Arikamedu ancient port",
    "Kaveripattinam ancient port",
    "Puhar ancient port",
    "Tamralipta ancient port",
    "Bharuch ancient port",
    "Sopara ancient port",

    // Architecture and cultural heritage
    "ancient Indian port architecture",
    "ancient coastal settlements in India",
    "Indian maritime cultural heritage",
    "India's coastal trade heritage",
    "Muziris heritage sites",
    "Harappan port town Lothal",

    // Travel and itinerary intent
    "ancient port heritage tour",
    "India maritime heritage tour",
    "ancient Indian port sites to visit",
    "Kerala maritime heritage tour",
    "Pattanam and Muziris heritage tour",
    "Indian coastal heritage travel",
    "private heritage tours in India",

    // Brand
    "India Heritage Travel",
  ],

  // ----- AUTHOR & PUBLISHER -----
  authors: [
    {
      name: "India Heritage Travel",
      url: SITE_URL,
    },
  ],

  creator: "India Heritage Travel",
  publisher: "India Heritage Travel",
  category: "Travel",

  // ----- CANONICAL -----
  alternates: {
    canonical: BLOG_PATH,
  },

  // ----- ROBOTS -----
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // ----- OPEN GRAPH -----
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: BLOG_URL,
    siteName: "India Heritage Travel",

    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,

    images: [
      {
        url: FEATURED_IMAGE,
        width: 1200,
        height: 630,
        alt: FEATURED_IMAGE_ALT,
      },
    ],
  },

  // ----- TWITTER / X -----
  twitter: {
    card: "summary_large_image",

    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,

    images: [
      {
        url: FEATURED_IMAGE,
        alt: FEATURED_IMAGE_ALT,
      },
    ],
  },
};
