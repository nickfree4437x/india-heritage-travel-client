
import type { Metadata } from "next";

// ============================================
// BLOG PAGE SEO METADATA
// ============================================

export const metadata: Metadata = {
  metadataBase: new URL("https://indiaheritagetravel.com"),

  applicationName: "India Heritage Travel",
  referrer: "origin-when-cross-origin",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  // Primary SEO Metadata
  title:
    "India Travel Blog | Heritage, Culture & Travel Guides",

  description:
    "Explore India through travel guides, heritage destinations, cultural experiences, food journeys, solo travel tips, honeymoon ideas and expert travel insights.",

  keywords: [
    // Primary keyword
    "India Travel Blog",

    // Supporting travel keywords
    "India Travel Guide",
    "Travel Blogs India",
    "India Tourism",
    "Travel Tips India",
    "India Itinerary",

    // Heritage and cultural travel
    "India Heritage Travel",
    "Indian Heritage",
    "Cultural Travel India",

    // Travel interest-based keywords
    "Solo Travel India",
    "Honeymoon in India",
    "India Food Guide",

    // Destination and regional travel
    "Jaipur Travel Guide",
    "Rajasthan Travel Blog",
    "Golden Triangle Guide",
  ],

  authors: [
    {
      name: "India Heritage Travel",
      url: "https://indiaheritagetravel.com",
    },
  ],

  creator: "India Heritage Travel",
  publisher: "India Heritage Travel",
  category: "Travel",

  // Canonical URL
  // Paginated canonicals are handled in app/blog/page.tsx
  alternates: {
    canonical: "/blog",
  },

  // Robots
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

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://indiaheritagetravel.com/blog",
    siteName: "India Heritage Travel",

    title:
      "India Travel Blog | Heritage, Culture & Travel Guides",

    description:
      "Discover India's heritage destinations, cultural experiences, food journeys, travel guides and practical travel tips with India Heritage Travel.",

    images: [
      {
        url: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779634924/hero-1_xs9azf.jpg",
        width: 1200,
        height: 630,
        alt: "India Heritage Travel Blog – Heritage, Culture and Travel Guides",
      },
    ],
  },

  // Twitter
  twitter: {
    card: "summary_large_image",

    title:
      "India Travel Blog | Heritage, Culture & Travel Guides",

    description:
      "Explore India's heritage, destinations, cultural experiences, food guides and practical travel insights.",

    images: [
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779634924/hero-1_xs9azf.jpg",
    ],
  },
};
