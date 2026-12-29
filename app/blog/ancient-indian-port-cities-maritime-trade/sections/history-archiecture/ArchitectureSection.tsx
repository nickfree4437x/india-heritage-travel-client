
"use client";

import Image from "next/image";

export default function ArchitectureSection() {
  return (
    <section className="w-full bg-white py-1 md:py-1 scroll-mt-20" id="port-architecture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Architecture and the Cultural Significance of Port Cities
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            Ancient Indian port cities were more than trading docks.
            They included warehouses, workshops, markets, water
            facilities and transport networks that supported maritime
            commerce. At
            <a
              href="https://whc.unesco.org/en/tentativelists/5918/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Lothal, the Harappan port-town in Gujarat
            </a>,
            archaeological remains of a basin, warehouse and bead-making
            activities provide insights into its urban planning and
            trading infrastructure. Similarly, excavations at
            <a
              href="https://www.keralatourism.org/muziris/historical-sites/pattanam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Pattanam in Kerala
            </a> have revealed wharf structures, pottery, beads and other
            remains that help reconstruct the life of an ancient
            maritime settlement.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Maritime trade also encouraged cultural exchange across
            India and distant regions, influencing languages, crafts,
            artistic traditions, technologies and religious practices.
            Buddhist and Hindu connections developed alongside
            commercial networks, creating opportunities for interaction
            between different communities. The architecture of coastal
            towns reflects multiple periods of construction and
            patronage, so not every fort, temple or coastal monument
            should be understood solely in the context of trade.
            Explore more
            <a
              href="https://www.indiaheritagetravel.com/blog"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Indian heritage and cultural stories
            </a> with India Heritage Travel.
          </p>
        </div>

        {/* Image */}
        <div className="mb-0">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1793183019/pexels-branphonegraphy-39142688_muatki.jpg"
              alt="Historic coastal architecture and ancient Indian port city heritage"
              fill
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), 1152px"
              className="object-cover"
            />
          </div>

          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via Pexels
          </p>
        </div>
      </div>
    </section>
  );
}
