
"use client";

import {
  Check,
  Hotel,
  Car,
  Utensils,
  CreditCard,
  Wifi,
  ChefHat,
  Plane,
} from "lucide-react";

export default function HighlightsInclusions() {
  const highlights = [
    "Discover Cochin's Colonial Heritage & Culture",
    "Experience Alleppey's Scenic Backwaters",
    "Explore Thekkady's Wildlife & Natural Beauty",
    "Discover Munnar's Lush Tea Plantations",
    "Visit Madurai's Historic Meenakshi Temple",
    "Experience Thanjavur's Rich Cultural Heritage",
    "Explore Pondicherry's French Colonial Charm",
    "Discover Mahabalipuram's Ancient Shore Temples",
  ];

  const inclusions = [
    { icon: Hotel, text: "11 Nights Hotel\nAccommodation" },
    { icon: Car, text: "Local Driver &\nGuides" },
    { icon: Utensils, text: "Daily Breakfast" },
    { icon: CreditCard, text: "All Costs Covered" },
    { icon: Wifi, text: "In-Car Wi-Fi" },
    { icon: ChefHat, text: "Cooking Classes\n& Dinner" },
    { icon: Plane, text: "Airport Transfers" },
  ];

  return (
    <section className="md:py-0 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-10">

          {/* Tour Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Tour Highlights
            </h2>

            <ul className="space-y-3 text-gray-700 text-xs font-light">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2"
                >
                  <Check
                    className="text-[#AF956C] shrink-0 mt-0.5"
                    size={16}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              What's Included
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <Icon
                      size={18}
                      className="text-[#AF956C]"
                      aria-hidden="true"
                    />

                    <p className="text-[11px] font-light leading-tight whitespace-pre-line">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
