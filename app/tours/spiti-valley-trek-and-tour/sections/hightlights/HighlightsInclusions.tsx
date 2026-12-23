
"use client";

import {
  Check,
  Hotel,
  Car,
  Utensils,
  CreditCard,
  Wifi,
  Mountain,
  MapPin,
} from "lucide-react";

export default function HighlightsInclusions() {
  const highlights = [
    "Explore the dramatic mountain landscapes and scenic valleys of Spiti.",
    "Discover the charming Himalayan villages of Kaza and Langza.",
    "Visit the ancient Tabo Monastery, known for its rich Buddhist heritage.",
    "Experience the peaceful surroundings of Key Monastery.",
    "Admire the crystal-clear waters and high-altitude beauty of Chandratal Lake.",
    "Discover the fossil-rich village of Langza and its iconic Buddha statue.",
    "Enjoy breathtaking views of the rugged Himalayan mountains and remote landscapes.",
  ];

  const inclusions = [
    { icon: Hotel, text: "14 nights in selected hotels" },
    { icon: Car, text: "Private vehicle and driver" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: CreditCard, text: "Applicable trip costs" },
    { icon: Wifi, text: "In-car Wi-Fi" },
    { icon: Mountain, text: "Scenic mountain journeys" },
    { icon: MapPin, text: "Sightseeing as per itinerary" },
    { icon: Car, text: "Airport transfers" },
  ];

  return (
    <section>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">

          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium text-center tracking-[0.02em] text-[#2c2c2c] mb-5">
              Spiti Valley Tour Highlights
            </h2>

            <ul className="space-y-2 text-[12px] sm:text-[12px] text-gray-700 font-light">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="text-[#AF956C] mt-[2px] shrink-0"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-5 sm:p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium text-center tracking-[0.02em] text-[#2c2c2c] mb-6">
              Tour Inclusions
            </h2>

            <div className="grid grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <Icon size={18} className="text-[#AF956C]" />
                    <p className="text-[11px] leading-tight font-light text-gray-700">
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
