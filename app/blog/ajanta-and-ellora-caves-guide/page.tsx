
import type { Metadata } from "next";

// Metadata & Unified JSON-LD Graph
import { metadata as pageMetadata } from "./seo/metadata";
import { pageSchemaGraph } from "./seo/schema";

// Sections
import HeroSection from "./sections/hero-intro/HeroSection";
import IntroSection from "./sections/hero-intro/IntroSection";
import AjantaVsElloraSection from "./sections/hero-intro/AjantaVsElloraSection";
import AjantaHistorySection from "./sections/ajanta-history-architecture/AjantaHistorySection";
import AjantaArchitectureSection from "./sections/ajanta-history-architecture/AjantaArchitectureSection";
import ElloraHistorySection from "./sections/ellora-history-architecture/ElloraHistorySection";
import KailasaTempleSection from "./sections/ellora-history-architecture/KailasaTempleSection";
import TicketInformationSection from "./sections/pratical-guide/TicketInformationSection";
import HowToGetThereSection from "./sections/pratical-guide/HowToGetThereSection";
import ItinerarySection from "./sections/pratical-guide/ItinerarySection";
import BestTimeSection from "./sections/pratical-guide/BestTimeSection";
import VisitorTipsSection from "./sections/pratical-guide/VisitorTipsSection";
import NearbyAttractionsSection from "./sections/major-attraction/NearbyAttractionsSection";
import FoodExperiencesSection from "./sections/major-attraction/FoodExperiencesSection";
import WhyChooseSection from "./sections/pratical-guide/WhyChoose";
import FAQSection from "./sections/faq-section/FaqSection";
import SourcesSection from "./sections/pratical-guide/SourcesSection";
import MoreBlog from "./sections/more-blogs/MoreBlogs";

// Common
import Footer from "@/src/sections/footer/Footer";

// ============================================
// SEO METADATA
// ============================================

export const metadata: Metadata = pageMetadata;

// ============================================
// BLOG PAGE
// ============================================

export default function AjantaElloraGuidePage() {
  const jsonLd = JSON.stringify(pageSchemaGraph).replace(/</g, "\\u003c");

  return (
    <>
      {/* Unified JSON-LD Schema Graph */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd,
        }}
      />

      <main>
        {/* Hero */}
        <HeroSection />

        <IntroSection />
        <AjantaVsElloraSection />
        <AjantaHistorySection />
        <AjantaArchitectureSection />
        <ElloraHistorySection />
        <KailasaTempleSection />
        <TicketInformationSection />
        <HowToGetThereSection />
        <ItinerarySection />
        <BestTimeSection />
        <VisitorTipsSection />
        <NearbyAttractionsSection />
        <FoodExperiencesSection />
        <WhyChooseSection />
        <FAQSection />
        <SourcesSection />
        <MoreBlog />
      </main>

      <Footer />
    </>
  );
}
