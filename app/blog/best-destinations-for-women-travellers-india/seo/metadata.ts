
import type { Metadata } from "next";

// ============================================
// BEST DESTINATIONS FOR WOMEN TRAVELLERS - SEO METADATA
// ============================================

const SITE_URL = "https://indiaheritagetravel.com";

const BLOG_PATH =
  "/blog/best-destinations-for-women-travellers-india";

const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;

const BLOG_TITLE =
  "Best Destinations for Women Travellers in India";

const BLOG_DESCRIPTION =
  "Explore India's best destinations for women travellers, from Rajasthan and Kerala to Goa, Rishikesh and the Himalayas.";

const FEATURED_IMAGE =
  "https://res.cloudinary.com/dja5yspwr/image/upload/v1785123229/pexels-sunaina-ravikumar-1597491343-27403390_ce8irk.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  applicationName: "India Heritage Travel",
  referrer: "origin-when-cross-origin",

  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,

  keywords: [
    // Primary keyword
    "Best Destinations for Women Travellers in India",

    // Secondary keywords
    "Best Places for Women Travellers in India",
    "Women Travelling in India",
    "Solo Female Travel in India",
    "Places to Visit in India for Women",

    // Destination-based keywords
    "Rajasthan for Women Travellers",
    "Kerala for Women Travellers",
    "Goa for Women Travellers",
    "Rishikesh for Women Travellers",
    "Himachal Pradesh for Women Travellers",
    "Golden Triangle Tour for Women",
    "Pondicherry for Women Travellers",
    "Nainital for Women Travellers",
    "Northeast India for Women Travellers",

    // Travel planning and experience keywords
    "Luxury Travel for Women in India",
    "Luxury Women Tours in India",
    "Women's Heritage Tours in India",
    "5 Day Rajasthan Itinerary",
    "Women Travel Tips for India",
    "Female Travel Safety in India",

    // Brand keyword
    "India Heritage Travel",
  ],

  authors: [
    {
      name: "India Heritage Travel",
      url: SITE_URL,
    },
  ],

  creator: "India Heritage Travel",
  publisher: "India Heritage Travel",
  category: "Travel",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  alternates: {
    canonical: BLOG_URL,
  },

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
        alt: "Women exploring destinations and travel experiences in India",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    images: [
      {
        url: FEATURED_IMAGE,
        alt: "Women exploring destinations and travel experiences in India",
      },
    ],
  },
};
