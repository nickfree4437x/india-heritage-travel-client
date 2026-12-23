"use client";

import Image from "next/image";
import Link from "next/link";

// Explore More India Heritage Tours data
const tours = [
  {
    title: "Rajasthani Heritage Retreat",
    desc: "Discover Rajasthan’s royal heritage, historic forts, magnificent palaces and vibrant culture.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779527998/heritage_b4eaqj.jpg",
    alt: "Royal palaces and historic forts of Rajasthan",
    slug: "/tours/rajasthani-heritage-retreat-tour",
  },
  {
    title: "Royal-Triangle-Odyssey",
    desc: "Discover India’s iconic Golden Triangle with royal Rajasthan heritage, historic forts, vibrant culture and unforgettable sightseeing experiences.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534877/trail-tour_ypzior.png",
    alt: "Royal Triangle Odyssey tour across India’s heritage destinations",
    slug: "/tours/royal-triangle-odyssey-tour",
  },
  {
    title: "Southern Delights: A Journey Through Time",
    desc: "Discover the essence of Southern India on the 'Southern Delights' 17-day tour.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536598/delights_g6wjjy.jpg",
    alt: "Kerala backwaters and cultural landmarks of South India",
    slug: "/tours/southern-delights-tour",
  },
];

export default function RecommendedTours() {
  return (
    <section className="
      max-w-[1400px]
      mx-auto
      px-4 sm:px-6
      py-8 sm:py-10 md:py-14
    ">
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
      <div className="
        grid grid-cols-1 md:grid-cols-3
        gap-6 sm:gap-8 md:gap-10
        mb-4 sm:mb-6
      ">
        {tours.map((tour, index) => (
          <Link
            key={index}
            href={tour.slug}
            className="block group mb-10"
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
              <div className="
                relative
                h-[220px] sm:h-[240px]
                w-full
                overflow-hidden
              ">
                <Image
                  src={tour.image}
                  alt={tour.alt}
                  fill
                  className="object-cover transition-transform duration-700"
                />

                {/* Image Overlay */}
                <div className="
                  absolute inset-0
                  bg-black/10
                  opacity-0
                  group-hover:opacity-100
                  transition
                " />
              </div>

              {/* Tour Content */}
              <div className="p-5 sm:p-6 space-y-3">
                <h3 className="
                  text-[16px] sm:text-[17px]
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