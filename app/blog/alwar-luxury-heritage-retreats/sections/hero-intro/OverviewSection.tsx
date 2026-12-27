"use client";

import Image from "next/image";
import { InThisGuideCard } from "./InThisGuide";

const glanceData = [
  {
    label: "Distances from Base",
    value: (
      <>
        Alwar is approximately 150–170 km from Delhi and 150–165 km from Jaipur. Allow around 3–4
        hours by road, depending on your starting point, route and traffic.
      </>
    ),
  },
  {
    label: "Museum Entry & Timings",
    value: (
      <>
        Government Museum: ₹20 for Indian adults and ₹100 for foreign adults (listed rates;
        reconfirm). Open 9:45 am–5:15 pm, Monday closed.
      </>
    ),
  },
  {
    label: "Access & Weekly Closures",
    value: (
      <>
        Government Museum closed on <strong>Mondays</strong>. City Palace visiting hours listed as
        10 am–4:30 pm, except <strong>Fridays</strong>. Bala Quila is currently listed as
        temporarily closed to tourists.
      </>
    ),
  },
  {
    label: "Time Needed",
    value: (
      <>
        1–2 days for Alwar&apos;s principal heritage attractions. Allow <strong>2–3 days</strong> if
        you also want to explore Sariska Tiger Reserve and enjoy a relaxed heritage stay.
      </>
    ),
  },
];

export default function OverviewSection() {
  return (
    <section id="alwar-at-a-glance" className="w-full bg-white py-3 md:py-5" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Intro paragraph — before the card */}
        <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-3 md:mb-4">
          Alwar luxury heritage hotels and palace stays include lake palaces, hill forts, and
          fort palaces such as Siliserh Lake Palace, Hill Fort Kesroli, Tijara Fort Palace in nearby
          Khairthal Tijara, and Amanbagh in Ajabgarh. Alwar suits couples, heritage lovers, wildlife
          and photography enthusiasts, Delhi based weekenders, and slow travellers. Ideal stay: two
          nights, ideally combining a heritage hotel with Sariska. Last reviewed December 2026.
        </p>

        {/* Glance card */}
        <div className="bg-[#FAF8F5] border border-[#e2d9d0] rounded-lg overflow-hidden mb-4 md:mb-6">

          {/* Heading */}
          <div className="px-5 pt-5 pb-1">
            <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
              Alwar at a Glance
            </h2>
          </div>

          {/* 4-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y-0 md:divide-x divide-[#e2d9d0] px-2 pb-3">
            {glanceData.map((col) => (
              <div key={col.label} className="px-4 py-3">
                <p className="text-[14px] sm:text-[15px] text-[#2c2c2c] mb-1.5">
                  {col.label}
                </p>
                <p className="text-[12px] sm:text-[13px] text-gray-700 leading-relaxed font-light">
                  {col.value}
                </p>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="px-5 py-3 border-t border-[#e2d9d0]">
            <p className="text-[12px] sm:text-[13px] text-gray-700 leading-relaxed font-light">
              Visitor context: Sariska Tiger Reserve&apos;s published seasonal access period is
              1 October to 30 June, with timings varying between winter and summer. Check current
              safari availability and entry conditions before travelling.
            </p>
          </div>
        </div>

        {/* Original text content — paragraph moved to IntroSection */}

        {/* In This Guide TOC */}
        <InThisGuideCard />

        {/* Image */}
        <div>
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1791786751/pexels-roman-saienko-1867764487-29112883_zjvfxj.jpg"
              alt="Scenic overview of heritage palaces, Aravalli hills, and luxury heritage hotel settings in Alwar, Rajasthan"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via pexels
          </p>
        </div>

      </div>
    </section>
  );
}
