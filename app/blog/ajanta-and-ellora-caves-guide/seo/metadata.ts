import type { Metadata } from "next";

// ============================================================
// AJANTA & ELLORA BLOG METADATA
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
    absolute: "Ajanta & Ellora Caves Guide: Tickets & Timings",
  },

  description:
    "Plan your Ajanta and Ellora Caves visit with ticket information, timings, historic cave highlights, travel tips and a practical 2-day itinerary.",

  keywords: [
    // Blog keyword targets
    "Ajanta Caves",
    "Ellora Caves",
    "Ajanta Ellora Guide",
    "Kailasa Temple",
    "Ajanta Murals",
    "UNESCO World Heritage Sites India",
    "Ellora Architecture",
    "Ajanta History",
    "Aurangabad Tourism",
    "Maharashtra Heritage Tour",
    "Ajanta Ellora Tickets",
    "Ajanta Ellora Travel Guide",
    "Ajanta Cave Paintings",
    "Ellora Jain Caves",
    "India Heritage Travel",
  ],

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

  // ----- OPEN GRAPH -----
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://indiaheritagetravel.com/blog/ajanta-and-ellora-caves-guide",
    siteName: "India Heritage Travel",

    title: "Ajanta & Ellora Caves Guide: Tickets & Timings",

    description:
      "Explore Ajanta and Ellora Caves with practical information on tickets, timings, historic cave highlights, travel tips and a 2-day itinerary.",

    images: [
      {
        url: "https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg",
        width: 1200,
        height: 630,
        alt: "Ancient rock-cut Buddhist cave architecture at Ajanta Caves, Maharashtra, India",
      },
    ],
  },

  // ----- TWITTER / X -----
  twitter: {
    card: "summary_large_image",

    title: "Ajanta & Ellora Caves Guide: Tickets & Timings",

    description:
      "Plan your Ajanta and Ellora visit with ticket information, timings, historic cave highlights and a practical 2-day itinerary.",

    images: [
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg",
    ],
  },
};