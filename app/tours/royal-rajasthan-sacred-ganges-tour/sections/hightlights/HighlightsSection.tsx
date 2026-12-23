
"use client";

import {
  Check,
  Hotel,
  Car,
  Utensils,
  Wifi,
  CreditCard,
  Plane,
  Bus,
} from "lucide-react";

export default function HighlightsSection() {
  const highlights = [
    "Witness the Taj Mahal at sunrise in Agra",
    "Explore Rajasthan's royal forts, palaces, and desert cities",
    "Experience the spiritual charm of Pushkar and Varanasi",
    "Discover the architectural wonders of Khajuraho and Orchha",
    "Enjoy the rich heritage, culture, and local traditions of North India",
  ];

  const inclusions = [
    { icon: Hotel, text: "20 Nights Hotel Accommodation" },
    { icon: Car, text: "Private Driver & Local Guides" },
    { icon: Utensils, text: "Daily Breakfast" },
    { icon: CreditCard, text: "All Costs Covered" },
    { icon: Wifi, text: "Wi-Fi in the Car" },
    { icon: Utensils, text: "Cooking Class & Dinner" },
    { icon: Plane, text: "Airport Transfers" },
    { icon: Bus, text: "Delhi Rickshaw Ride" },
  ];

  return (
    <section className="w-full" aria-label="Tour highlights and inclusions">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">

          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Tour Highlights
            </h2>

            <ul className="space-y-4 text-gray-700 text-xs sm:text-sm font-light">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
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

          {/* Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Tour Inclusions
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    className="flex flex-col items-center gap-2"
                  >
                    <Icon
                      size={20}
                      className="text-[#AF956C]"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] sm:text-xs font-light leading-relaxed text-gray-700">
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
