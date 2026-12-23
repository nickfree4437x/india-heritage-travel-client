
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

export default function OdysseyHighlights() {
  const highlights = [
    "Explore Delhi, Mandawa, Jaipur, Agra and Varanasi",
    "Discover the iconic Taj Mahal and its Mughal heritage",
    "Experience the spiritual atmosphere of Varanasi's Ganga Ghats",
    "Explore Rajasthan's historic forts, heritage and vibrant culture",
    "Experience local markets, traditional culture and regional experiences",
  ];

  const inclusions = [
    { icon: Hotel, text: "9 Nights Hotel\nAccommodation" },
    { icon: Car, text: "Private Driver &\nLocal Guides" },
    { icon: Utensils, text: "Daily Breakfast" },
    { icon: CreditCard, text: "All Costs Covered" },
    { icon: Wifi, text: "In-Car Wi-Fi" },
    { icon: ChefHat, text: "Cooking Experience\n& Dinner" },
    { icon: Plane, text: "Airport Transfers" },
    { icon: Bus, text: "Rickshaw Ride" },
  ];

  return (
    <section className="md:py-0 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Highlights */}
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

          {/* Inclusions */}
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
