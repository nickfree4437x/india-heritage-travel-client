
"use client";

import Image from "next/image";

export default function OverviewSection() {
  return (
    <section className="w-full bg-white py-0 md:py-2 scroll-mt-20" id="maritime-trade">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            How Sea Trade Tied Ancient India Together
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Maritime trade in India grew over many centuries
            instead of blooming during one brief golden age.
            The Harappan Civilization kept trade ties with regions
            during the third and second millennia BCE and archaeological
            finds show that they reached overseas.
            Later, ports on Indias southern coasts became key
            hubs of Indian Ocean trade, linking merchants and markets
            in faraway lands.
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
            Seasonal monsoon winds have guided Indian maritime trade for centuries. They show 
            sailors when to sail and when to wait, turning wind patterns into a timetable. 
            Coastal routes and river networks link the ports to tiny trading settlements and 
            to markets far inland. Ships make stops at ports on their journeys, giving merchants 
            a chance to swap goods and grow their commercial reach. The story of these maritime 
            networks across the Indian Ocean is fascinating. Read more about the
            <a
              href="https://www.ignca.gov.in/PDF_data/Mausam_Concept.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}maritime networks of the Indian Ocean
            </a>.
          </p>

          {/* Subheading */}
          <div className="mb-1">
            <h3 className="text-[14px] sm:text-[16px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide">
              What travelled across the sea?
            </h3>
          </div>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            In times, Indian maritime trade moved many goods across the waters. Spices like Malabar 
            pepper, soft cotton textiles, colorful beads, precious stones, ivory and aromatic items 
            were some of the exports. On the hand, goods coming into India included wine jars, glass 
            items, metals, pottery and coins. These imports changed over time. Depended on the region 
            involved. The trade was not about foreign buyers. Indian merchants and sailors played a 
            role in building and maintaining trade networks across the Arabian Sea and the Bay of 
            Bengal. They were not just passing through. They were shaping the flow of goods and ideas. 
            Explore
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
