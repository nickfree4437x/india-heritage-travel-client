"use client";

import Image from "next/image";
import Link from "next/link";

export default function RecommendedTours() {
  // Explore More India Heritage Tours data
  const tours = [
    {
      title: "The Royal Heritage Trail Tour",
      desc: "An 8-day heritage journey through Delhi, Mandawa, Jaipur, and Agra, featuring historic forts, royal palaces, vibrant culture, and timeless architectural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529731/r1_urhezn.jpg",
      alt: "Royal palaces and historic forts of Rajasthan",
      slug: "/tours/the-royal-heritage-trail-tour",
    },
    {
      title: "Mystical North India Discovery Tour",
      desc: "An 8-day North India journey through Delhi, Mandawa, Jaipur, and Agra, combining historic landmarks, cultural traditions, royal heritage, and iconic architectural experiences.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529759/r2_ijxsvn.jpg",
      alt: "Historic landmarks and cultural heritage of North India",
      slug: "/tours/mystical-north-india-discovery-tour",
    },
    {
      title: "Heritage Odyssey: North To South India Tour",
      desc: "Discover South India through a 17-day journey featuring Cochin's heritage, Alleppey's backwaters, Thekkady's natural landscapes, Munnar's tea plantations, and Mumbai's cultural landmarks.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529784/r3_wapfho.webp",
      alt: "South India heritage featuring Kerala backwaters and cultural landmarks",
      slug: "/tours/heritage-odyssey-tour",
    },
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-8 py-10">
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
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        {tours.map((tour, i) => (
          <Link
            key={i}
            href={tour.slug}
            className="
              block
              bg-white
              rounded-sm
              shadow-sm
              border border-[#eee7dd]
              overflow-hidden
              transition-all duration-500
              hover:shadow-md
              hover:-translate-y-2
              cursor-pointer
            "
          >
            {/* Tour Image */}
            <div className="relative h-[240px] w-full overflow-hidden group">
              <Image
                src={tour.img}
                alt={tour.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Tour Content */}
            <div className="p-6 space-y-3">
              <h3 className="text-[17px] font-semibold text-red-500 leading-snug hover:underline">
                {tour.title}
              </h3>

              <p className="text-gray-700 text-[13px] font-light leading-relaxed line-clamp-4">
                {tour.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}