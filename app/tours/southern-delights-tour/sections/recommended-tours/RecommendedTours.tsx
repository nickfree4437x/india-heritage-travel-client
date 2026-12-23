
"use client";

import Image from "next/image";
import Link from "next/link";

// Explore More India Heritage Tours data
const tours = [
  {
    title: "The Royal Heritage Trail Tour",
    desc: "Discover India's royal heritage on an 8-day journey through Delhi, Mandawa, Jaipur and Agra, exploring historic forts, traditional havelis and magnificent architectural landmarks.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534877/trail-tour_ypzior.png",
    alt: "Historic forts and royal heritage architecture of Rajasthan",
    slug: "/tours/the-royal-heritage-trail-tour",
  },
  {
    title: "India Wildlife & Heritage Tour",
    desc: "Experience India's rich heritage and wildlife on a 13-day journey featuring Delhi, Ranthambore and Rajasthan's historic destinations, cultural attractions and natural landscapes.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532950/hero_xrxpym.jpg",
    alt: "Rajasthan heritage sites and wildlife landscapes",
    slug: "/tours/journey-through-heritage-wildlife",
  },
  {
    title: "Southern Splendors: Culture & Nature Trail",
    desc: "Explore South India's cultural heritage and natural beauty on a 19-day journey from Mumbai to Hampi, discovering historic landmarks, scenic landscapes and diverse regional traditions.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535291/splander_rxivgm.png",
    alt: "South India heritage architecture and scenic landscapes",
    slug: "/tours/southern-splendors-tour",
  },
];

export default function RecommendedTours() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Section Heading */}
      <h2 className="
        text-[20px] sm:text-[24px] md:text-[28px]
        font-semibold
        text-center
        text-[#2c2c2c]
        tracking-wide
        mb-6 sm:mb-8
      ">
        Explore More India Heritage Tours
      </h2>

      {/* Tour Cards */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-10 mb-10">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={tour.slug}
            className="block group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            <div className="
              bg-white rounded-sm
              shadow-sm
              border border-[#eee7dd]
              overflow-hidden
              transition-all duration-500
              hover:shadow-md
              hover:-translate-y-2
            ">

              {/* Tour Image */}
              <div className="relative h-[240px] w-full overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="
                  absolute inset-0
                  bg-black/10
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity duration-300
                " />
              </div>

              {/* Tour Content */}
              <div className="p-6 space-y-3">
                <h3 className="
                  text-[17px]
                  font-semibold
                  text-red-500
                  leading-snug
                  group-hover:underline
                ">
                  {tour.title}
                </h3>

                <p className="
                  text-gray-700
                  text-[13px]
                  font-light
                  leading-relaxed
                  line-clamp-4
                ">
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
