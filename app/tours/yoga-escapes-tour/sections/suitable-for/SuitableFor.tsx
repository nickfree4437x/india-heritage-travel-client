
"use client";

import {
  Briefcase,
  Leaf,
  Users,
  PersonStanding,
} from "lucide-react";
import Breadcrumb from "@/src/common/Breadcrumb/Breadcrumb";

export default function YogaSuitableFor() {
  // Suitable For Items
  const items = [
    {
      icon: Briefcase,
      title: "Corporate Wellness Retreats",
    },
    {
      icon: Leaf,
      title: "Yoga, Meditation & Spiritual Experiences",
    },
    {
      icon: Users,
      title: "Friends & Family Wellness Holidays",
    },
    {
      icon: PersonStanding,
      title: "Solo Wellness & Yoga Travel",
    },
  ];

  // Navigation Locations
  const locations = [
    { name: "Delhi", id: "delhi" },
    { name: "Agra", id: "agra" },
    { name: "Jaipur", id: "jaipur" },
    { name: "Rishikesh", id: "rishikesh" },
  ];

  return (
    <>
      {/* Sticky Navigation */}
      <nav
        aria-label="Yoga Escapes Tour destinations"
        className="
          sticky top-0 z-30
          bg-[#9A7A58]
          text-white
          overflow-x-auto
        "
      >
        <div
          className="
            max-w-6xl mx-auto
            px-4 sm:px-6
            py-4
            flex justify-center items-center
            gap-4 sm:gap-6
            text-[12px] sm:text-[13px] md:text-[15px]
            font-medium
            whitespace-nowrap
          "
        >
          {locations.map((loc, index) => (
            <span key={loc.id} className="flex items-center gap-2">
              <a
                href={`#${loc.id}`}
                className="
                  relative group
                  hover:underline
                  transition-all duration-300
                  focus-visible:outline focus-visible:outline-2
                  focus-visible:outline-offset-4
                "
              >
                {loc.name}
              </a>

              {index !== locations.length - 1 && (
                <span className="opacity-60" aria-hidden="true">
                  |
                </span>
              )}
            </span>
          ))}
        </div>
      </nav>

      {/* Breadcrumb */}
      <Breadcrumb title="Yoga Escapes Tour" />

      {/* Main Section */}
      <section
        className="
          bg-white
          pt-8 sm:pt-8
          pb-8 sm:pb-10
          px-4 sm:px-6
        "
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <h2
            className="
              text-[20px] sm:text-[24px] md:text-[26px]
              font-semibold
              tracking-wide
              text-center
              text-[#2c2c2c]
              mb-6 sm:mb-8
            "
          >
            Suitable For
          </h2>

          {/* Cards Grid */}
          <div
            className="
              grid grid-cols-2 md:grid-cols-4
              gap-x-4 sm:gap-x-8 md:gap-x-12
              gap-y-8 sm:gap-y-10
              text-center
            "
          >
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="
                    group
                    flex flex-col items-center
                    gap-3 sm:gap-4
                    px-2 sm:px-4 md:px-6
                    py-4 sm:py-6 md:py-8
                    rounded-md
                    transition-all duration-500
                  "
                >
                  {/* Icon */}
                  <Icon
                    size={34}
                    aria-hidden="true"
                    className="
                      text-[#9A7A58]
                      transition-all duration-500
                      sm:w-[38px] sm:h-[38px]
                      md:w-[42px] md:h-[42px]
                    "
                  />

                  {/* Title */}
                  <p
                    className="
                      font-light
                      text-[#3a3a3a]
                      text-[12px] sm:text-[13px] md:text-[13px]
                      leading-relaxed
                      max-w-[220px]
                    "
                  >
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
