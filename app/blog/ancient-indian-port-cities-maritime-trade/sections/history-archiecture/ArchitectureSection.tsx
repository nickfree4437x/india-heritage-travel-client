
"use client";

import Image from "next/image";

export default function ArchitectureSection() {
  return (
    <section className="w-full bg-white py-1 md:py-1 scroll-mt-20" id="port-architecture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Architecture in Port Cities: The Cultural Significance of Port Cities
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            I think Ancient Indian port cities were more than just trading docks. Ancient Indian port 
            cities included warehouses, workshops, markets, water facilities and transport networks 
            that supported commerce. At
            <a
              href="https://whc.unesco.org/en/tentativelists/5918/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Lothal, the Harappan port-town in Gujarat
            </a>,
            Old traces of a basin, a storehouse and work on beads give us clues about how the 
            city was laid out and how trade worked there. In the way, digs at
            <a
              href="https://www.keralatourism.org/muziris/historical-sites/pattanam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "} </a>I visited Pattanam in Kerala. Was amazed to see wharf structures, pottery, 
              beads and other remains. These findings help us reconstruct the life of a maritime 
              settlement.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Maritime trade helped bring people across India and faraway places. It led to the sharing 
            of languages, tools, art styles, new technologies and religious ways of life. Buddhist and 
            Hindu ideas spread along with goods and ships. This happened right alongside trade routes. 
            These connections let different groups of people meet and learn from one another. Many 
            buildings along the coast, like forts, temples and other monuments, show signs of being 
            built over time by rulers and communities. So, we should not think of every one of these 
            structures as a result of trade. They also carry the marks of cultural and political 
            changes over the years.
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
