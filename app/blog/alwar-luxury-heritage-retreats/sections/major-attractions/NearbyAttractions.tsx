"use client";

import Link from "next/link";

export default function NearbyAttractions() {
  return (
    <section id="nearby-attractions" className="w-full bg-white py-1 md:py-1" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          Nearby Attractions
        </h2>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            Alwar sits within easy reach of several remarkable heritage stops. Abhaneri&apos;s Chand
            Baori in Dausa district is one of India&apos;s most striking 8th to 9th century stepwells,
            while Jaipur (roughly 150 km south) and Delhi (roughly 150 km north) make natural
            extensions of a Rajasthan itinerary.{" "}
            <a
              href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/bhangarh-fort"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Bhangarh Fort
            </a>
            , roughly 50 km from Sariska, preserves 16th to 17th century ruins with access strictly
            restricted between sunrise and sunset, and the 15th century{" "}
            <a
              href="https://neemranahotels.com/fort-palace-neemrana"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Neemrana Fort Palace
            </a>{" "}
            on the Delhi to Jaipur Highway offers a memorable lunch or overnight stop explore our{" "}
            <Link
              href="https://offbeatpeak.com/destination/rajasthan/neemrana-fort-palace/"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Neemrana Fort Palace stay guide
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
