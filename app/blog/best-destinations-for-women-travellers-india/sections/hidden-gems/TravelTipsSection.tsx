
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-3 sm:py-2 scroll-mt-20" id="travel-tips">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Luxury travel tips for women.
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785138467/pexels-shantanu09-11974144_kki5zm.jpg"
              alt="Luxury travel experiences and accommodation in India"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via Pexels
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            Some small amount of preparation can make a luxury trip around India much nicer and allow 
            one to explore at their own pace. Choose some nice hotels or boutique type heritage places 
            based on reviews that match the area and style you like. If visiting a few cities arrange 
            private transfers in advance. Having a local guide can make for a more interesting visit 
            to sights, markets and other places of interest. Check out the facilities, location, 
            cancellation policy and what is included before finalising a booking.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            It is equally important to leave some flexibility in your
            itinerary. Avoid scheduling too many activities in one
            day, keep essential travel documents accessible and
            consider suitable travel insurance for your journey.
            Women planning a more personalised holiday can explore
            our{" "}
            <Link
              href="/blog/womens-luxury-tours-in-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              women’s luxury tours in India.
            </Link>{" "}
             Also look at our {" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              personal travel experiences for the lady travelling alone.
            </Link>{" "}
          </p>
        </div>
      </div>
    </section>
  );
}
