
import type { Metadata } from "next";

// SEO Components
import BreadcrumbSchema from "@/src/common/seo/BreadcrumbSchema";
import TourSchema from "@/src/common/seo/TourSchema";

// Common components
import Footer from "@/src/sections/footer/Footer";
import CommonForm from "@/src/tours/CommonForm";
import TourSteps from "@/src/tours/book-now/sections/tour-steps/TourSteps";

// Page sections
import HeroSection from "./sections/hero/HeroSection";
import SuitableFor from "./sections/suitable-for/SuitableFor";
import TourDetails from "./sections/tour-details/TourDetails";
import TourLayout from "./layout/TourLayout";
import RecommendedTours from "../divine-kashmir-and-exciting-ladakh/sections/recommended-tours/RecommendedTours";

// ============================================
// SEO METADATA
// ============================================
export const metadata: Metadata = {
  title: "Spiti Valley Tour Package | Himalayan Adventure",

  description:
    "Explore Spiti Valley's ancient monasteries, remote villages and stunning Himalayan landscapes on an unforgettable adventure.",

  
keywords: [
  // Primary booking-intent keywords
  "Spiti Valley Tour Package",
  "Spiti Valley Tour",
  "Spiti Valley Trip",
  "Spiti Valley Travel Package",
  "Spiti Valley Holiday Package",
  "Spiti Valley Adventure Tour",
  "Spiti Valley Road Trip",
  "Himachal Pradesh Tour Package",
  "Spiti Valley Sightseeing Tour",
  "Spiti Valley Travel Itinerary",

  // Destination-based keywords
  "Kaza Spiti Valley",
  "Kaza Spiti Tour",
  "Manali to Spiti Valley Tour",
  "Chandratal Lake Tour",
  "Tabo Monastery Tour",
  "Langza Village Spiti Valley",
  "Komic Village Spiti Valley",
  "Hikkim Village Tour",
  "Gue Village Spiti Valley",

  // Attractions and experiences
  "Spiti Valley Monastery Tour",
  "Spiti Valley Buddhist Heritage",
  "Chandratal Lake Himachal Pradesh",
  "Spiti Valley Fossils",
  "Langza Golden Buddha Statue",
  "Hikkim Post Office",
  "Himalayan Mountain Village Tour",
  "Spiti Valley Cultural Tour",
  "Spiti Valley Mountain Landscapes",
  "Atal Tunnel to Spiti Valley",
],

  alternates: {
    canonical: "/tours/spiti-valley-trek-and-tour",
  },

  openGraph: {
    title: "Spiti Valley Tour Package | Himalayan Adventure",
    description:
      "Discover Spiti Valley's ancient monasteries, remote villages and breathtaking Himalayan landscapes.",
    url: "https://indiaheritagetravel.com/tours/spiti-valley-trek-and-tour",
    siteName: "India Heritage Travel",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Spiti Valley Tour Package | Himalayan Adventure",
    description:
      "Explore Spiti Valley's monasteries, remote villages and stunning Himalayan landscapes.",
  },
};

// ============================================
// PAGE COMPONENT
// ============================================
export default function SpitiValleyTourPackagePage() {
  return (
    <div>
      {/* Breadcrumb Schema - SEO */}
      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://indiaheritagetravel.com",
          },
          {
            name: "Spiti Valley Tour Package",
            url: "https://indiaheritagetravel.com/tours/spiti-valley-trek-and-tour",
          },
        ]}
      />

      {/* Tour Schema - SEO */}
      <TourSchema
        name="Spiti Valley Tour Package"
        description="Explore Spiti Valley through ancient monasteries, high-altitude villages, dramatic Himalayan landscapes, scenic treks, and unforgettable adventure experiences."
        url="https://indiaheritagetravel.com/tours/spiti-valley-trek-and-tour"
      />

      {/* Hero Section */}
      <HeroSection />
      <SuitableFor />
      <TourLayout>
        <TourDetails />
      </TourLayout>
      <TourSteps />

      {/* Booking Form */}
      <CommonForm tourName="spiti-valley-trek-and-tour" />

      <RecommendedTours />
      <Footer />
    </div>
  );
}
