
"use client";

import {
  Check,
  Hotel,
  Car,
  Utensils,
  Wifi,
  Plane,
  CreditCard,
  ChefHat,
  Bus,
} from "lucide-react";

export default function HighlightsInclusions() {
  // Tour Highlights
  const highlights = [
    "Witness the magnificent Taj Mahal at sunrise in Agra",
    "Discover Delhi's historic landmarks and bustling markets",
    "Explore Jaipur's royal heritage, forts and palaces",
    "Experience Mandawa's painted havelis and Shekhawati heritage",
  ];

  // Tour Inclusions
  const inclusions = [
    { icon: Hotel, text: "7 nights,\nchosen hotels" },
    { icon: Car, text: "Local driver,\nguide" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: CreditCard, text: "All costs covered" },
    { icon: Wifi, text: "In-car Wi-Fi" },
    { icon: ChefHat, text: "Cooking classes,\ndinner" },
    { icon: Plane, text: "Airport transfers" },
    { icon: Bus, text: "Delhi rickshaw ride" },
  ];

  return (
    <section className="w-full bg-white py-4 sm:py-2">
      <div className="max-w-5xl mx-auto px-3 sm:px-0">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">

          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] sm:text-[20px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em] text-[#2c2c2c]">
              Highlights
            </h2>

            <ul className="space-y-3 text-[#555] text-[12px] sm:text-[13px] font-light">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check
                    size={15}
                    aria-hidden="true"
                    className="text-[#AF956C] shrink-0 mt-[2px]"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] sm:text-[20px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em] text-[#2c2c2c]">
              Inclusions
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
                      aria-hidden="true"
                      className="text-[#AF956C]"
                    />

                    <p className="text-[10px] sm:text-[11px] leading-tight text-[#555] whitespace-pre-line">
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
