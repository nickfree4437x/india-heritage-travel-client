
"use client";

import Image from "next/image";
import Link from "next/link";

// Recommended India Wellness Tours
const tours = [
  {
    title: "Ayurveda Wellness Tour India",
    desc: "Discover India's traditional healing practices through Ayurveda, holistic wellness therapies and rejuvenating experiences.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545537/recom_x6z095.webp",
    alt: "Ayurveda wellness and traditional healing experience in India",
    slug: "/tours/ayurveda-journey-tour",
  },
];

export default function RecommendedTours() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-10">
      {/* Section Heading */}
      <h2
        className="
          text-[20px] sm:text-[24px] md:text-[28px]
          font-semibold
          text-center
          text-[#2c2c2c]
          tracking-wide
          mb-6 sm:mb-8
        "
      >
        Explore More India Wellness Tours
      </h2>

      {/* Tour Cards */}
      <div className="flex justify-center mb-10">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={tour.slug}
            className="block group w-full max-w-[380px]"
          >
            <div
              className="
                bg-white rounded-sm
                shadow-sm
                border border-[#eee7dd]
                overflow-hidden
                transition-all duration-500
                hover:shadow-md
                hover:-translate-y-1
              "
            >
              {/* Tour Image */}
              <div className="relative h-[240px] w-full overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />

                {/* Image Overlay */}
                <div
                  className="
                    absolute inset-0
                    bg-black/10
                    opacity-0
                    group-hover:opacity-100
                    transition
                  "
                />
              </div>

              {/* Tour Content */}
              <div className="p-6 space-y-3">
                <h3
                  className="
                    text-[17px]
                    font-semibold
                    text-red-500
                    leading-snug
                    group-hover:underline
                  "
                >
                  {tour.title}
                </h3>

                <p
                  className="
                    text-gray-700
                    text-[13px]
                    font-light
                    leading-relaxed
                    line-clamp-4
                  "
                >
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
