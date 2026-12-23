"use client";

import Image from "next/image";
import Link from "next/link";

// ============================================================================
// DATA - Explore More India Heritage Tours
// ============================================================================

const tours = [
  {
    title: "The Royal Heritage Trail Tour",
    desc: "Enjoy an 8-day journey through Delhi, Mandawa, Jaipur, and Agra, exploring magnificent forts, historic havelis, royal architecture, and the rich cultural heritage of Rajasthan.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779525489/tour1_pkzz1n.webp",
    alt: "Historic forts and royal heritage architecture of Rajasthan",
    slug: "/tours/the-royal-heritage-trail-tour",
  },
  {
    title: "Royal Rajasthan & Sacred Ganges",
    desc: "Experience a 20-day journey through India's royal and spiritual heritage, travelling from historic Delhi to sacred Varanasi while discovering magnificent palaces, cultural landmarks, and timeless traditions.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779525516/tour2_cjzckz.webp",
    alt: "Historic architecture and cultural heritage of Rajasthan and Varanasi",
    slug: "/tours/royal-rajasthan-sacred-ganges-tour",
  },
  {
    title: "Southern Delights: A Journey Through Time",
    desc: "Discover the beauty of Southern India on a 17-day journey through historic cities, scenic coastal destinations, Kerala's backwaters, and remarkable cultural and natural attractions.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536598/delights_g6wjjy.jpg",
    alt: "Kerala backwaters and scenic landscapes of South India",
    slug: "/tours/southern-delights-tour",
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function RecommendedTours() {
  // ==========================================================================
  // MAIN RENDER
  // ==========================================================================

  return (
    <section className="max-w-[1400px] mx-auto px-6 py-8 md:py-12">
      {/* ====================================================================
          SECTION HEADING
      ==================================================================== */}
      <h2
        className="
          text-[20px] sm:text-[24px] md:text-[28px]
          font-semibold
          text-center
          mb-6 sm:mb-8
          text-[#2c2c2c]
          tracking-wide
        "
      >
        Explore More India Heritage Tours
      </h2>

      {/* ====================================================================
          TOURS GRID
      ==================================================================== */}
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        {tours.map((tour, index) => (
          <Link key={index} href={tour.slug} className="block group">
            <div
              className="
                bg-white rounded-sm
                shadow-sm
                border border-[#eee7dd]
                overflow-hidden 
                transition-all duration-500
                hover:shadow-md
                hover:-translate-y-2
              "
            >
              {/* Tour Image */}
              <div className="relative h-[240px] w-full overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700"
                />

                {/* Image Hover Overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* Tour Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-[17px] font-semibold text-red-500 leading-snug group-hover:underline">
                  {tour.title}
                </h3>

                <p className="text-gray-700 text-[13px] font-light leading-relaxed line-clamp-4">
                  {tour.desc}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}