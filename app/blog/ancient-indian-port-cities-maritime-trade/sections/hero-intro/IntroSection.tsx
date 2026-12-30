
"use client";

import Image from "next/image";

export default function IntroSection() {
  return (
    <section className="w-full bg-white py-2 md:py-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Ancient Indian Port Cities and Maritime Trade: Where India Met the World
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            Before the age of modern shipping, India’s coastline was very important for international 
            maritime trade. India’s coastline linked Indian ports with merchants across the Arabian 
            Sea and the Bay of Bengal. These ancient Indian ports helped trade pepper, pearls, textiles 
            and precious stones. India’s coastline also linked with Africa, Arabia, the Mediterranean 
            and Southeast Asia. This created centers of economic and cultural exchange. 
            <a
              href="https://drs.nio.res.in/drs/bitstream/handle/2264/3442/Saundaryashri_Stud_Ind_Hist_Arc_Lit_Phil_695a.pdf?sequence=1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Explore research on India’s ancient maritime trade.
            </a>
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Many ancient Indian ports have vanished over time, leaving behind archaeological ruins and 
            hints of their past. Their stories are pieced together using findings from excavations, 
            old writings and the memories passed down through traditions. Still, figuring out the 
            location of some of these ports is not easy. Sometimes the old records and physical 
            evidence do not match up. Are too vague. This makes it hard to be sure which site was 
            once a port. Researchers continue to study these clues, trying to understand more about 
            the trade and life along the coast in times.
            <a
              href="https://whc.unesco.org/en/tentativelists/5492/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Arikamedu and its historical significance
            </a>
              {" "}provides understanding into Indias trade links.
                These historic sites continue to give views on Indias maritime past and cultural heritage.
                Learn more
            <a
              href="https://www.indiaheritagetravel.com/blog"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}heritage and travel guides from India Heritage Travel
            </a>
            .
          </p>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1793181513/pexels-ankit-rainloure-1425442-14438781_kjtfsf.jpg"
              alt="Ancient Indian maritime trade routes connecting coastal ports across the Arabian Sea and Bay of Bengal"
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
