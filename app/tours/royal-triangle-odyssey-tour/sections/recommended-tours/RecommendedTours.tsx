
"use client";

import Image from "next/image";
import Link from "next/link";

const tours = [
  {
    title: "The Royal Heritage Trail Tour",
    desc: "Explore Delhi, Mandawa, Jaipur and Agra on a memorable heritage journey through historic forts, royal architecture, traditional havelis and the cultural treasures of Rajasthan and North India.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534877/trail-tour_ypzior.png",
    alt: "Historic forts and royal heritage architecture of Rajasthan",
    slug: "/tours/the-royal-heritage-trail-tour",
  },
  {
    title: "North India Tour Package",
    desc: "Discover North India's cultural and spiritual heritage through historic cities, magnificent monuments, traditional experiences and sacred destinations, travelling from Delhi to Varanasi.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529935/hero_vfhtr5.jpg",
    alt: "Historic landmarks and cultural heritage of North India",
    slug: "/tours/mystical-north-india-discovery-tour",
  },
  {
    title: "Southern Splendors: Culture & Nature Trail Tour",
    desc: "Discover South India's cultural heritage and natural beauty on a journey from Mumbai to Hampi, exploring historic destinations, scenic landscapes and remarkable architectural treasures.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535291/splander_rxivgm.png",
    alt: "South India landscapes and cultural heritage across Kerala and Hampi",
    slug: "/tours/southern-splendors-tour",
  },
];

export default function OdysseyRecommendedTours() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12">
      {/* Section Heading */}
      <h2 className="text-[20px] sm:text-[24px] md:text-[28px] font-semibold text-center text-[#2c2c2c] tracking-wide mb-6 sm:mb-8">
        Explore More India Heritage Tours
      </h2>

      {/* Tour Cards */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-10 mb-10">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={tour.slug}
            className="block group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AF956C] focus-visible:ring-offset-4"
          >
            <article className="h-full bg-white rounded-sm shadow-sm border border-[#eee7dd] overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              {/* Tour Image */}
              <div className="relative h-[240px] w-full overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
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
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
