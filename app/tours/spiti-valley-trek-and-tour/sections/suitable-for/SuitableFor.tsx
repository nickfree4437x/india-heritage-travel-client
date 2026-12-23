
"use client";

import {
  Briefcase,
  Flower2,
  Users,
  PersonStanding,
} from "lucide-react";

import Breadcrumb from "@/src/common/Breadcrumb/Breadcrumb";

export default function SuitableFor() {
  const locations = [
    "Delhi",
    "Chandigarh",
    "Manali",
    "Chandratal",
    "Kaza",
    "Tabo",
    "Langza",
  ];

  const items = [
    {
      icon: Briefcase,
      title: "Corporate and Group Travel",
    },
    {
      icon: Flower2,
      title: "Spiritual, Cultural and Heritage Experiences",
    },
    {
      icon: Users,
      title: "Friends and Family Travel",
    },
    {
      icon: PersonStanding,
      title: "Solo Travel",
    },
  ];

  return (
    <>
      {/* Sticky Navigation */}
      <nav
        aria-label="Spiti Valley tour destinations"
        className="sticky top-0 z-30 bg-[#9A7A58] shadow-sm"
      >
        <div className="overflow-x-auto scrollbar-hide">
          <div
            className="
              min-w-max
              max-w-6xl mx-auto
              flex items-center
              justify-start sm:justify-center
              px-3 sm:px-5 lg:px-6
              py-3 sm:py-4
              gap-3 sm:gap-5 md:gap-6
            "
          >
            {locations.map((loc, index) => {
              const id = loc.toLowerCase().replace(/\s+/g, "-");

              return (
                <div
                  key={id}
                  className="flex items-center gap-3 sm:gap-5 md:gap-6 shrink-0"
                >
                  <a
                    href={`#${id}`}
                    className="
                      whitespace-nowrap
                      text-[11px] sm:text-[13px] md:text-[14px]
                      font-medium
                      tracking-[0.02em]
                      text-white/95
                      hover:text-white hover:underline
                      focus-visible:outline focus-visible:outline-2
                      focus-visible:outline-white focus-visible:outline-offset-4
                      transition-all duration-300
                    "
                  >
                    {loc}
                  </a>

                  {index !== locations.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-white/40 shrink-0"
                    >
                      |
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <Breadcrumb title="Spiti Valley Tour Package" />

      {/* Main Section */}
      <section
        aria-labelledby="suitable-for-heading"
        className="bg-white pt-8 sm:pt-8 pb-8 sm:pb-10 px-4 sm:px-6"
      >
        <h2
          id="suitable-for-heading"
          className="
            text-[20px] sm:text-[24px] md:text-[26px]
            font-semibold
            text-center
            text-[#2c2c2c]
            tracking-wide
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
            max-w-7xl mx-auto
            text-center
          "
        >
          {items.map((item) => {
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
                <Icon
                  aria-hidden="true"
                  size={34}
                  className="
                    text-[#9A7A58]
                    transition-all duration-500
                    sm:w-[38px] sm:h-[38px]
                    md:w-[42px] md:h-[42px]
                  "
                />

                <p
                  className="
                    font-light
                    text-[#3a3a3a]
                    text-[12px] sm:text-[13px] md:text-[13px]
                    leading-relaxed
                  "
                >
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
