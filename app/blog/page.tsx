
import type { Metadata } from "next";

// Common components
import Footer from "@/src/sections/footer/Footer";

// Page sections
import HeroSection from "./components/HeroSection";
import BlogsGrid from "./components/BlogsGrid";

// SEO Metadata
import { metadata as pageMetadata } from "./components/metadata";

// ============================================
// PAGE PROPS
// ============================================

type BlogsPageProps = {
  searchParams?: Promise<{
    page?: string | string[];
  }>;
};

// ============================================
// PAGINATION HELPER
// ============================================

function getCurrentPage(page?: string | string[]): number {
  const rawPage = Array.isArray(page) ? page[0] : page;

  if (!rawPage || !/^[1-9]\d*$/.test(rawPage)) {
    return 1;
  }

  const parsedPage = Number(rawPage);

  return Number.isSafeInteger(parsedPage) ? parsedPage : 1;
}

// ============================================
// DYNAMIC SEO METADATA
// ============================================

export async function generateMetadata({
  searchParams,
}: BlogsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const currentPage = getCurrentPage(params?.page);

  const canonicalUrl =
    currentPage === 1
      ? "/blog"
      : `/blog?page=${currentPage}`;

  return {
    ...pageMetadata,

    alternates: {
      ...pageMetadata.alternates,
      canonical: canonicalUrl,
    },
  };
}

// ============================================
// PAGE COMPONENT
// ============================================

export default async function BlogsPage({
  searchParams,
}: BlogsPageProps) {
  const params = await searchParams;
  const currentPage = getCurrentPage(params?.page);

  return (
    <main className="w-full bg-white">
      <HeroSection />

      {/* Blogs Grid */}
      <BlogsGrid currentPage={currentPage} />

      <Footer />
    </main>
  );
}
