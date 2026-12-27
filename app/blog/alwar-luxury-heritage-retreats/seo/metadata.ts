import type { Metadata } from "next";

// ============================================
// CONSTANTS
// ============================================
const SITE_URL = "https://indiaheritagetravel.com";
const BLOG_PATH = "/blog/alwar-luxury-heritage-retreats";
const BLOG_URL = `${SITE_URL}${BLOG_PATH}`;
const FEATURED_IMAGE =
  "https://res.cloudinary.com/dja5yspwr/image/upload/v1791786064/pexels-jatin-chaudhary-820545799-34548994_bizxlx.jpg";

const BLOG_TITLE = "Alwar Heritage Hotels & Luxury Stays Guide";

const BLOG_DESCRIPTION =
  "Explore Alwar's heritage hotels, royal palaces and luxury stays, with travel tips and a practical itinerary.";

const OG_TITLE = "Alwar Heritage Hotels & Luxury Stays";

const OG_DESCRIPTION =
  "Discover Alwar's royal palace stays, heritage forts, luxury retreats and Sariska safari travel tips.";

const FEATURED_IMAGE_ALT =
  "Siliserh Lake Palace overlooking the lake and Aravalli hills near Alwar, Rajasthan";

// ============================================
// ALWAR LUXURY HERITAGE HOTELS - SEO METADATA
// ============================================
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "India Heritage Travel",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  
  keywords: [
    // Primary Search Intent
    "Alwar luxury heritage hotels",
    "Alwar luxury heritage retreats",
    "Luxury heritage hotels in Alwar",
    "Alwar heritage stays",
    "Alwar palace stays",
    "Alwar heritage hotels and palace stays",

    // Accommodation & Stay Intent
    "Siliserh Lake Palace",
    "Hill Fort Kesroli",
    "Tijara Fort Palace",
    "Amanbagh",
    "Sariska Palace",
    "Luxury heritage stays in Rajasthan",

    // Alwar Attractions & Places
    "Places to visit in Alwar",
    "Bala Quila",
    "Alwar City Palace",
    "Vinay Vilas Mahal",
    "Moosi Maharani Ki Chhatri",
    "Siliserh Lake",
    "Bhangarh Fort",
    "Chand Baori",
    "Neemrana Fort Palace",

    // History & Architecture
    "Alwar royal heritage",
    "Alwar royal architecture",
    "Rajput architecture",
    "Mughal architecture",
    "Alwar history",
    "Aravalli Hills",

    // Wildlife & Safari
    "Sariska Tiger Reserve",
    "Sariska safari",
    "Wildlife safari in Rajasthan",
    "Sariska and Alwar travel",

    // Travel Planning & Local Experiences
    "Alwar travel guide",
    "Alwar Rajasthan travel",
    "Alwar weekend getaway from Delhi",
    "Alwar heritage itinerary",
    "Nearby attractions in Alwar",
    "Alwar ka Mawa",
    "Rajasthani cuisine"
  ],

  authors: [{ name: "Isha" }],
  creator: "Isha",
  publisher: "India Heritage Travel",
  category: "Travel",
  alternates: {
    canonical: BLOG_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: BLOG_URL,
    siteName: "India Heritage Travel",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    // NOTE: publishedTime is inferred from the visible "12 Oct" byline; confirm actual publish date.
    publishedTime: "2026-10-12T00:00:00+05:30",
    modifiedTime: "2026-12-09T00:00:00+05:30",
    authors: ["Isha"],
    images: [
      {
        url: FEATURED_IMAGE,
        width: 1200,
        height: 630,
        alt: FEATURED_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@IndeHeritageTrv",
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
