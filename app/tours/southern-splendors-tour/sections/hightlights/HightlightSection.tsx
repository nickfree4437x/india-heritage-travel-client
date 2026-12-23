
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
  Bus,
} from "lucide-react";

export default function HighlightsInclusions() {
  const highlights = [
    "Cochin: A Tapestry of Time and Trade",
    "Kerala Backwaters Cruise",
    "Western Ghats Landscapes",
    "Munnar Tea Gardens",
    "Mysore Palace & Local Cuisine",
    "Hoysala Heritage Journey",
    "UNESCO World Heritage Sites",
  ];

  const inclusions = [
    { icon: Hotel, text: "6 nights in selected hotels" },
    { icon: Car, text: "Local driver and guide" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: CreditCard, text: "All applicable costs covered" },
    { icon: Wifi, text: "In-car Wi-Fi" },
    { icon: ChefHat, text: "Cooking class and dinner" },
    { icon: Plane, text: "Airport transfers" },
    { icon: Bus, text: "Delhi rickshaw ride" },
  ];

  return (
    <section>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6 md:gap-10">

          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-lg md:text-xl font-medium mb-5 text-center tracking-[0.02em]">
              Tour Highlights
            </h2>

            <ul className="space-y-3 text-gray-700 text-sm font-light">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <Check
                    className="text-[#AF956C] shrink-0 mt-0.5"
                    size={16}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-lg md:text-xl font-medium mb-5 text-center tracking-[0.02em]">
              Tour Inclusions
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-7 text-center">
              {inclusions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-start gap-2"
                  >
                    <Icon
                      size={20}
                      className="text-[#AF956C]"
                      strokeWidth={1.7}
                    />
                    <p className="text-xs leading-relaxed font-light text-gray-700">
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
