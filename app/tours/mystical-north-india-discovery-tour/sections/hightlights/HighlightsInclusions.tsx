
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
    "Explore seven historic destinations across North India",
    "Visit the iconic Taj Mahal and discover Mughal heritage in Agra",
    "Admire the UNESCO-listed temples and intricate carvings of Khajuraho",
    "Experience the spiritual Ganga Aarti along the sacred ghats of Varanasi",
    "Discover Rajasthan's fresco-painted havelis and royal heritage",
  ];

  const inclusions = [
    { icon: Hotel, text: "11 Nights' Accommodation" },
    { icon: Car, text: "Private Car & Driver" },
    { icon: Utensils, text: "Daily Breakfast" },
    { icon: CreditCard, text: "Tour Inclusions" },
    { icon: Wifi, text: "In-Car Wi-Fi" },
    { icon: ChefHat, text: "Cooking Class & Dinner" },
    { icon: Plane, text: "Airport Transfers" },
    { icon: Bus, text: "Delhi Rickshaw Ride" },
  ];

  return (
    <section className="py-2">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Tour Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Highlights of Our North India Tour
            </h2>

            <ul className="space-y-3 text-gray-700 text-xs font-light">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="text-[#AF956C] shrink-0 mt-0.5" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              What's Included in This North India Tour
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <Icon size={18} className="text-[#AF956C]" />

                    <p className="text-[11px] leading-tight font-light">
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
