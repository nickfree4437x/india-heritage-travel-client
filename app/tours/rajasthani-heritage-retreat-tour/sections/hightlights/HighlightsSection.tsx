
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

export default function HighlightsSection() {
  const highlights = [
    "Explore the vibrant heritage of Delhi and Old Delhi.",
    "Discover fresco-painted havelis in Mandawa.",
    "Experience Rajasthan's desert culture and camel heritage in Bikaner.",
    "Visit the Golden City of Jaisalmer and its magnificent fort.",
    "Explore Jodhpur's royal palaces and Blue City charm.",
    "Discover Udaipur's beautiful lakes and royal palaces.",
    "Experience the spiritual atmosphere of Pushkar.",
    "Explore Agra's iconic Taj Mahal and Mughal heritage.",
  ];

  const inclusions = [
    { icon: Hotel, text: "15 nights in selected hotels" },
    { icon: Car, text: "Private car and driver" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: CreditCard, text: "Included tour expenses" },
    { icon: Wifi, text: "In-car Wi-Fi" },
    { icon: ChefHat, text: "Cooking classes and dinner" },
    { icon: Plane, text: "Airport transfers" },
    { icon: Bus, text: "Delhi rickshaw ride" },
  ];

  return (
    <section>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">

          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Highlights
            </h2>

            <ul className="space-y-3 text-gray-700 font-light text-xs">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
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
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Inclusions
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <Icon size={18} className="text-[#AF956C]" />
                    <p className="text-[11px] font-light leading-tight">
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
