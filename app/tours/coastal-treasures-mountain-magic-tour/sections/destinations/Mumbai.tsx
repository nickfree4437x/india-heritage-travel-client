
"use client";

import Image from "next/image";

export default function Mumbai() {
  return (
    <div
      id="mumbai"
      className="w-full max-w-5xl mx-auto scroll-mt-24 md:scroll-mt-28"
    >
      {/* Section Heading */}
      <h3
        className="
          text-[16px] sm:text-[20px] md:text-[22px]
          tracking-wide
          text-[#2c2c2c]
          font-semibold
          mb-4 sm:mb-3
        "
      >
        Mumbai – Gateway of India & Cultural Heritage
      </h3>

      {/* Description */}
      <div
        className="
          text-gray-700
          text-[12px] sm:text-[13px] md:text-[14px]
          font-[300]
          leading-relaxed
          text-justify
          space-y-3 sm:space-y-4
          mb-4 sm:mb-5 md:mb-6
        "
      >
        <p>
          Mumbai, popularly known as the{" "}
          <span className="font-medium">"City of Dreams"</span>, is
          India's financial capital and one of its largest cities.
          Located along the Arabian Sea, it is known for its diverse
          culture, fast-paced lifestyle, and historic landmarks.
        </p>

        <p>
          The iconic Gateway of India is one of Mumbai's most
          recognizable landmarks. Chhatrapati Shivaji Maharaj Terminus
          is a UNESCO World Heritage Site renowned for its remarkable
          architecture. Marine Drive, often called the{" "}
          <span className="font-medium">"Queen's Necklace"</span>{" "}
          because of its sparkling nighttime lights, offers a
          picturesque waterfront experience. Juhu Beach is another
          popular attraction where visitors can enjoy Mumbai's
          vibrant coastal atmosphere.
        </p>
      </div>

      {/* Image */}
      <div
        className="
          w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0
        "
      >
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529329/mumbai_cgurku.jpg"
          alt="Mumbai skyline and iconic landmarks including Gateway of India"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 960px"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>
    </div>
  );
}
