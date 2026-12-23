
"use client";

import { Briefcase, Leaf, Users, User } from "lucide-react";
import Breadcrumb from "@/src/common/Breadcrumb/Breadcrumb";

export default function SuitableFor() {
  const navLinks = [
    { name: "Mumbai", id: "mumbai" },
    { name: "Cochin", id: "cochin" },
    { name: "Alleppey", id: "alleppey" },
    { name: "Thekkady", id: "thekkady" },
    { name: "Munnar", id: "munnar" },
    { name: "Ooty", id: "ooty" },
    { name: "Mysore", id: "mysore" },
    { name: "Hassan", id: "hassan" },
    { name: "Hampi", id: "hampi" },
  ];

  const items = [
    {
      icon: Briefcase,
      title: "Corporate Travel",
    },
    {
      icon: Leaf,
      title: "Spiritual, Cultural, Artistic & Gastronomic Interests",
    },
    {
      icon: Users,
      title: "Friends & Family Travel",
    },
    {
      icon: User,
      title: "Solo Travel",
    },
  ];

  return (
    <>
      {/* Sticky Navigation */}
      <div className="sticky top-0 z-30 bg-[#9A7A58] shadow-sm">
        <div className="overflow-x-auto scrollbar-hide">
          <nav
            aria-label="Tour itinerary navigation"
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
            {navLinks.map((link, index) => (
              <div
                key={link.id}
                className="flex items-center gap-3 sm:gap-5 md:gap-6 shrink-0"
              >
                <a
                  href={`#${link.id}`}
                  className="
                    whitespace-nowrap
                    text-[11px] sm:text-[13px] md:text-[14px]
                    font-medium
                    tracking-[0.02em]
                    text-white/95
                    hover:text-white hover:underline
                    transition-all duration-300
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-white
                  "
                >
                  {link.name}
                </a>

                {index !== navLinks.length - 1 && (
                  <span aria-hidden="true" className="text-white/40 shrink-0">
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Breadcrumb */}
      <Breadcrumb title="South India Heritage Tour" />

      {/* Suitable For Section */}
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
                  flex flex-col items-center justify-start
                  gap-3 sm:gap-4
                  px-2 sm:px-4 md:px-6
                  py-4 sm:py-6 md:py-8
                  transition-all duration-300
                "
              >
                <Icon
                  aria-hidden="true"
                  size={34}
                  strokeWidth={1.7}
                  className="
                    text-[#9A7A58]
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    sm:w-[38px] sm:h-[38px]
                    md:w-[42px] md:h-[42px]
                  "
                />

                <p
                  className="
                    font-light
                    text-[#3a3a3a]
                    text-[12px] sm:text-[13px]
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
