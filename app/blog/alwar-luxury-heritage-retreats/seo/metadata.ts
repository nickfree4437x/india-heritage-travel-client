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
    "Alwar luxury heritage retreats",
    "Alwar luxury heritage hotels",
    "Alwar heritage stays",
    "Alwar Rajasthan",
    "Luxury heritage hotels in Alwar",
    "Alwar travel guide",
    "Alwar royal palaces",
    "Alwar Fort",
    "Sariska Tiger Reserve",
    "Siliserh Lake Palace",
    "Hill Fort Kesroli",
    "Tijara Fort Palace",
    "Royal heritage of Alwar",
    "Alwar heritage tourism",
    "Heritage hotels in Rajasthan",
    "Rajasthan luxury travel",
    "best luxury heritage hotels in Alwar",
    "Alwar luxury heritage accommodation",
    "luxury heritage stay in Alwar",
    "Alwar weekend getaway from Delhi",
    "how far is Alwar from Delhi and Jaipur",
    "best time to visit Alwar",
    "places to visit in Alwar",
    "how many days do you need in Alwar",
    "Alwar heritage itinerary",
    "Alwar and Sariska safari",
    "heritage accommodation near Sariska",
    "private chauffeur tours from Delhi or Jaipur",
    "Alwar heritage hotels and palace stays",
    "Alwar royal architecture",
    "solo female heritage travel in Alwar",
    "luxury heritage accommodation in Rajasthan",
    "Bala Quila",
    "Alwar Fort",
    "hilltop fort",
    "Alwar City Palace",
    "Vinay Vilas Mahal",
    "City Palace Museum",
    "Moosi Maharani Ki Chhatri",
    "Royal cenotaph",
    "pink sandstone cenotaph",
    "Siliserh Lake",
    "Siliserh Lake Palace",
    "lake palace",
    "Sariska Tiger Reserve",
    "Sariska safari",
    "Sariska Palace",
    "Tijara Fort Palace",
    "Khairthal Tijara",
    "Bhangarh Fort",
    "Bhangarh Fort near Alwar",
    "Hill Fort Kesroli",
    "14th-century fort",
    "Chand Baori",
    "Abhaneri",
    "Neemrana Fort Palace",
    "Jai Samand Lake",
    "Pandu Pol Temple",
    "Aravalli Hills",
    "Aravalli ridge",
    "Aravalli wildlife",
    "Luxury travel tips",
    "Family travel tips",
    "Solo female traveler tips",
    "Private chauffeur tours",
    "Customised itineraries",
    "Luxury heritage stays",
    "Heritage dining",
    "Romantic heritage stays",
    "Honeymoon in Alwar",
    "Weekend getaway from Delhi",
    "Two-day Alwar itinerary",
    "Two-day palace and tiger escape",
    "Alwar travel planning",
    "Rajasthan private tours",
    "Professional local guides",
    "Women-safe tours in India",
    "Safari bookings",
    "Premium end-to-end travel service"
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
