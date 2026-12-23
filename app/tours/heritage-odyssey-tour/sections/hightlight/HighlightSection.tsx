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
  // Highlights data
  const highlights = [
    "Explore Jaipur's royal palaces, historic forts, and Pink City heritage.",
    "Witness the timeless beauty of the Taj Mahal in Agra.",
    "Explore the UNESCO-listed Ajanta and Ellora Caves and their ancient rock-cut heritage.",
    "Experience Mumbai's iconic landmarks and vibrant cultural heritage.",
    "Explore Thekkady's wildlife sanctuary and scenic spice plantations.",
    "Enjoy Munnar's tea gardens, rolling hills, and scenic landscapes.",
  ];

  // Inclusions data with icons
  const inclusions = [
    { icon: Hotel, text: "6 Nights' Hotel Accommodation" },
    { icon: Car, text: "Local Driver and Guide" },
    { icon: Utensils, text: "Daily breakfast" },
    { icon: CreditCard, text: "All costs covered" },
    { icon: Wifi, text: "In-car Wi-Fi" },
    { icon: ChefHat, text: "Cooking Classes and Dinner" },
    { icon: Plane, text: "Airport transfer" },
    { icon: Bus, text: "Local heritage experiences" },
  ];

  return (
    <section className="py-2">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Highlights */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Highlights
            </h2>

            <ul className="space-y-1.5 text-gray-700 text-xs font-light">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Check className="text-[#AF956C]" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Inclusions */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6">
            <h2 className="text-[18px] md:text-[20px] font-medium mb-5 text-center tracking-[0.02em]">
              Inclusions
            </h2>

            {/* 4 Column Grid */}
            <div className="grid grid-cols-4 gap-y-6 gap-x-4 text-center">
              {inclusions.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex flex-col items-center gap-1.5">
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