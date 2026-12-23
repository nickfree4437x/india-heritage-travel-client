"use client";

import Link from "next/link";

const features = [
  "Private air-conditioned car and driver linking Alwar, Sariska, Neemrana, and Jaipur without rushing",
  "Licensed local guides matched to your pace and language to interpret Alwar's forts, palaces, and wildlife",
  "Carefully paced scheduling designed around opening hours, Monday closures, and safari slot availability",
  "Curated accommodation across Alwar luxury heritage hotels and tailored options including women-only heritage tours",
];

export default function PlanWithSpecialistSection() {
  return (
    <section className="w-full bg-white py-4 md:py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#faf8f5] border border-[#e8e2dc] rounded-lg p-6 sm:p-8">

          {/* Heading */}
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-3">
            Plan It with a Heritage Specialist
          </h2>

          {/* Intro paragraph */}
          <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed mb-4">
            We design private Alwar heritage itineraries for international and domestic travellers —
            whether you want a focused two-day Bala Quila and Sariska circuit, a lakeside palace stay at
            Siliserh, or women-only heritage tours with vetted stays and local support.
          </p>

          {/* Feature list */}
          <ul className="space-y-2.5 mb-6">
            {features.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-[3px] text-[#AF956C] font-semibold text-[13px] shrink-0">✓</span>
                <span className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="https://indiaheritagetravel.com/customize-your-journey"
              className="inline-flex items-center justify-center rounded-md bg-[#AF956C] px-5 py-2.5 text-[12px] sm:text-[13px] font-light text-white transition-colors duration-300 hover:bg-[#9d8157]"
            >
              Design a Custom Heritage Journey
            </Link>
            <Link
              href="https://indiaheritagetravel.com/contact"
              className="inline-flex items-center justify-center rounded-md border border-[#AF956C] px-5 py-2.5 text-[12px] sm:text-[13px] font-light text-[#AF956C] transition-colors duration-300 hover:bg-[#AF956C] hover:text-white"
            >
              Speak to a Travel Specialist
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
