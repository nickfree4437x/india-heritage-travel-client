
"use client";

import Image from "next/image";

export default function OverviewSection() {
  return (
    <section className="w-full bg-white py-0 md:py-2 scroll-mt-20" id="maritime-trade">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            How Maritime Trade Connected Ancient India
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Maritime trade in ancient India developed over several
            centuries rather than during a single golden age. The
            Harappan Civilization maintained trade connections with
            neighbouring regions during the third and second millennia
            BCE, with archaeological evidence pointing to overseas
            contacts. In later centuries, ports along India's western
            and southern coasts became important centres of Indian
            Ocean trade, connecting merchants and markets across
            distant regions. Explore the
            <a
              href="https://drs.nio.res.in/drs/bitstream/handle/2264/7782/Curr_Sci_113_1618a.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}archaeological evidence of ancient Indian maritime connections
            </a>.
          </p>

          {/* Subheading */}
          <div className="mb-1">
            <h3 className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide">
              The Monsoon as a Natural Timetable
            </h3>
          </div>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Seasonal monsoon winds played an important role in ancient
            Indian maritime trade, helping sailors plan their sea
            journeys around changing wind patterns. Coastal routes and
            river networks also connected major ports with smaller
            trading settlements and inland markets. Ships often stopped
            at several ports along the way, allowing merchants to
            exchange goods and build wider commercial networks. Read
            more about the
            <a
              href="https://www.ignca.gov.in/PDF_data/Mausam_Concept.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}historical maritime networks of the Indian Ocean
            </a>.
          </p>

          {/* Subheading */}
          <div className="mb-1">
            <h3 className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide">
              What Travelled Across the Sea?
            </h3>
          </div>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Ancient Indian maritime trade involved a wide range of
            goods. Malabar pepper, cotton textiles, beads, precious
            stones, ivory and aromatic products were among the
            important exports. Imported goods included wine jars,
            glassware, metals, pottery and coins, depending on the
            period and trading region. These exchanges were not
            driven by foreign demand alone; Indian merchants and
            sailors actively shaped commercial networks across the
            Arabian Sea and Bay of Bengal. Explore
            <a
              href="https://egyankosh.ac.in/bitstream/123456789/67195/1/Block-2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}historical trade patterns of peninsular India
            </a>
            {" "}to understand these wider commercial connections.
            India's coastal heritage can also be explored through
            <a
              href="https://www.indiaheritagetravel.com/blog/mahabalipuram-travel-guide"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Mahabalipuram's historic port and coastal heritage
            </a>
            {" "}and the
            <a
              href="https://www.indiaheritagetravel.com/blog/fort-kochi-boutique-hotels"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}maritime history of Fort Kochi
            </a>.
          </p>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1793181966/dorsa-masghati-5fPA8j4pcTY-unsplash_tk9tyl.jpg"
              alt="Ancient Indian maritime trade and historical sea connections across the Indian Ocean"
              fill
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), 1152px"
              className="object-cover"
            />
          </div>

          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via Unsplash
          </p>
        </div>
      </div>
    </section>
  );
}
