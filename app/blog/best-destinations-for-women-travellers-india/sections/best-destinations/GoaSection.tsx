"use client";

import Image from "next/image";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-3 sm:py-2 scroll-mt-20" id="goa">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Goa - Beaches, ease and effortless solo travel.
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785137424/pexels-j-singh-166004985-10898929_bbhchi.jpg"
              alt="Goa beaches and solo travel - safe coastal destination for women travellers"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via pexels
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            Goa still seems to be one of the easier places in India for a woman to travel to, pretty 
            much on her own terms - easy going dress code, nice little clusters of great boutique 
            style accommodation and that easy meet-the-traveller vibe in a walkable beach town type 
            environment.
          </p>
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            This works for women travellers as South Goa is usually associated with calmer beaches and 
            some boutique resort pockets with round the clock security. This makes it a good base for 
            those wanting some proper beach time but do not want to give up on the safety factor, you 
            know.
          </p>
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            This is best for people who are looking for a nice relaxing end to their longer India 
            trip, or just want a beach and wellness break.
          </p>
        </div>
        
      </div>
    </section>
  );
}