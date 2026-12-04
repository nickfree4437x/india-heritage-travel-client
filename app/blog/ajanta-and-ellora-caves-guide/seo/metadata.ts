import type { Metadata } from "next";

// ============================================================
// METADATA
// ============================================================

export const metadata: Metadata = {
  // ----- BASE -----
  metadataBase: new URL("https://indiaheritagetravel.com"),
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
    absolute:
      "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary",
  },

  description:
    "Your Ajanta and Ellora Caves guide: which caves matter, what tickets cost, why Ajanta and Ellora close on different days, and how to see both in two days.",

  // ----- AUTHOR & PUBLISHER -----
  authors: [
    {
      name: "India Heritage Travel",
      url: "https://indiaheritagetravel.com",
    },
  ],

  creator: "India Heritage Travel",
  publisher: "India Heritage Travel",
  category: "Travel",

  // ----- CANONICAL -----
  alternates: {
    canonical: "/blog/ajanta-and-ellora-caves-guide",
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

  // ----- OPEN GRAPH (Facebook / LinkedIn) -----
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://indiaheritagetravel.com/blog/ajanta-and-ellora-caves-guide",
    siteName: "India Heritage Travel",

    title:
      "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary",

    description:
      "Explore Ajanta murals, Ellora's Kailasa Temple, UNESCO heritage, tickets, travel tips, and Maharashtra's most extraordinary cave monuments.",

    images: [
      {
        url: "https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg",
        width: 1200,
        height: 630,
        alt: "Ancient Buddhist murals in Ajanta Caves, UNESCO World Heritage Site, Maharashtra India",
      },
    ],
  },

  // ----- TWITTER (X) -----
  twitter: {
    card: "summary_large_image",
    title: "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary",
    description:
      "Plan the perfect Ajanta and Ellora journey with cave highlights, UNESCO heritage insights, tickets, a 2-day itinerary, and practical travel advice.",
    images: [
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg",
    ],
  },
};