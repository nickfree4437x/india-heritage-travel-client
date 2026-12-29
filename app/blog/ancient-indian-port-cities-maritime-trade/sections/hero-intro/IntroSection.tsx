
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
            Long before modern shipping, India's coastline played an
            important role in international maritime trade. Ancient Indian
            ports connected merchants across the Arabian Sea and Bay of
            Bengal, facilitating the exchange of pepper, pearls, textiles
            and precious stones. These maritime trade networks also
            connected India with Africa, Arabia, the Mediterranean region
            and Southeast Asia, creating important centres of economic
            and cultural exchange.
            <a
              href="https://drs.nio.res.in/drs/bitstream/handle/2264/3442/Saundaryashri_Stud_Ind_Hist_Arc_Lit_Phil_695a.pdf?sequence=1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Explore archaeological research on India's ancient maritime trade.
            </a>
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Many ancient Indian ports have disappeared, leaving behind
            archaeological ruins and historical traces. Their histories
            are reconstructed through archaeological discoveries, literary
            sources and local traditions. However, identifying some ancient
            ports remains challenging because historical accounts and
            archaeological evidence do not always provide conclusive
            answers. Research on
            <a
              href="https://whc.unesco.org/en/tentativelists/5492/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Arikamedu and its historical significance
            </a>
            {" "}offers insights into India's ancient trade connections.
            These historic sites continue to provide valuable perspectives
            on the maritime history of India and its cultural heritage.
            Explore more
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
