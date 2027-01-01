
"use client";

import Link from "next/link";

export default function IntroSection() {
  return (
    <section className="w-full bg-white py-3 md:py-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          Why Choose India Heritage Travel?
        </h2>

        {/* Content */}
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            When planning a trip to India, having the journey planned around what interests you, 
            your comfort and your travel style makes it much easier. At India Heritage Travel we 
            put together a tailor-made itinerary which includes the route, transport and accommodation 
            for you. We make sure that the trip is enjoyable and well organised whether you are 
            visiting some of India’s great cities or travelling independently or on a holiday 
            with family and friends. Also for ladies travelling we plan interesting sightseeing 
            and have all the details sorted out for their convenience.
          </p>

          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            We aim to make all aspects of your holiday easy from destination choice, local guides, 
            transport and accommodation. Please have a look at our{" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              personal journeys for the solo woman traveller
            </Link>{" "}
            to see what we do or {" "}
            <Link
              href="/contact"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              contact us via
            </Link>{" "}
            our contact page to discuss your plans.
          </p>
        </div>
      </div>
    </section>
  );
}
