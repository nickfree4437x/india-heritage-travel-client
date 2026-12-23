
import type { Metadata } from "next";

// SEO Components
import BreadcrumbSchema from "@/src/common/seo/BreadcrumbSchema";
import TourSchema from "@/src/common/seo/TourSchema";

// Common components
import Footer from "@/src/sections/footer/Footer";
import CommonForm from "@/src/tours/CommonForm";
import TourSteps from "@/src/tours/book-now/sections/tour-steps/TourSteps";
import ExcludedServices from "../../tours/majestic-golden-triangle-tour/components/pricing/ExcludedServices";
import DetailedItineraryIntro from "@/src/tours/book-now/sections/itinerary/DetailedItinerary";

// Page sections
import RoyalTriangleHero from "./sections/hero/HeroSection";
import SuitableForSection from "./sections/suitable-for/SuitableFor";
import ToursLayout from "./layout/ToursLayout";
import RightBookingCard from "./booking-card/RightBookingCard";
import OdysseyCitiesSection from "./sections/odyssey-cities/OdysseyCitiesSection";
import OdysseyHighlightsSection from "./sections/hightlights/OdysseyHighlights";
import ItinerarySection from "./sections/itinerary/ItinerarySection";
import RecommendedTours from "./sections/recommended-tours/RecommendedTours";

// ============================================
// SEO METADATA
// ============================================

const pageTitle =
  "Golden Triangle with Varanasi Tour | India Heritage Journey";

const pageDescription =
  "Explore Delhi, Jaipur, Agra, Mandawa and Varanasi on a heritage journey featuring the Taj Mahal, historic forts, painted havelis and sacred Ganga Ghats.";

const pageUrl =
  "https://www.indiaheritagetravel.com/tours/royal-triangle-odyssey-tour";

const socialImage =
  "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534877/trail-tour_ypzior.png";

export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  keywords: [
    // Primary Tour Search Intent
    "Golden Triangle with Varanasi Tour",
    "Golden Triangle Tour with Varanasi",
    "Golden Triangle Varanasi Tour Package",
    "Delhi Agra Jaipur Varanasi Tour",

    // Heritage & Tour Planning Intent
    "Golden Triangle Heritage Tour",
    "India Heritage Tour Package",
    "North India Heritage Tour",
    "Delhi Agra Jaipur Tour Package",

    // Destination & Experience Intent
    "Mandawa Heritage Tour",
    "Jaipur Pink City Tour",
    "Taj Mahal Agra Tour",
    "Varanasi Ganga Aarti Tour",
    "Varanasi Spiritual Tour",
  ],

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "India Heritage Travel",
    type: "website",
    images: [
      {
        url: socialImage,
        alt: "Royal Triangle Odyssey tour across Delhi, Rajasthan, Agra and Varanasi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [socialImage],
  },
};

// ============================================
// PAGE COMPONENT
// ============================================

export default function GoldenTriangleVaranasiTourPage() {
  return (
    <div>
      {/* Breadcrumb Schema */}
      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://www.indiaheritagetravel.com",
          },
          {
            name: "Royal Triangle Odyssey Tour India",
            url: pageUrl,
          },
        ]}
      />

      {/* Tour Schema */}
      <TourSchema
        name="Royal Triangle Odyssey Tour India"
        description={pageDescription}
        url={pageUrl}
      />

      {/* Hero Section */}
      <RoyalTriangleHero />
      <SuitableForSection />

      {/* Tours Layout with Sidebar */}
      <ToursLayout right={<RightBookingCard />}>
        <OdysseyCitiesSection />
        <OdysseyHighlightsSection />

        <div className="space-y-4">
          <ItinerarySection />
          <ExcludedServices />
          <DetailedItineraryIntro />
        </div>
      </ToursLayout>

      <TourSteps />

      {/* Booking Form */}
      <CommonForm tourName="royal-triangle-odyssey-tour" />

      <RecommendedTours />
      <Footer />
    </div>
  );
}
