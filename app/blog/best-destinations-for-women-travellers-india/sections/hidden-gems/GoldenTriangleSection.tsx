
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-3 sm:py-1 scroll-mt-20" id="golden-triangle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Delhi and The Golden Triangle For First Timers
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-4">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785137858/Taj_Mahal__Edited_odj78y.jpg"
              alt="The Taj Mahal in Agra, one of the highlights of India's Golden Triangle"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via Wikipedia
          </p>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            The famous Golden Triangle of India comprises Delhi, Agra and Jaipur which make up a great 
            travel circuit with their unique history and architecture. In Delhi one gets to see the 
            Red Fort, Humayun’s Tomb and Qutub Minar. In Agra one sees the Taj Mahal and Agra fort 
            and in Jaipur there is the Amber Fort, City Palace and Hawa Mahal. This is a well-known 
            tourist area with many ways to travel between the cities making it easy for a first time 
            visitor to India to visit these places. Check out the Official{" "}
            <a
              href="https://www.incredibleindia.gov.in/content/incredible-india-v2/en/itineraries/pan-india/traversing-the-golden-triangle.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Incredible India Golden Triangle Itinerary
            </a>{" "}
            for details.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            <span className="font-semibold">Best For:</span> Those visiting India for the first time 
            and wanting to see the Taj Mahal, Delhi’s historic monuments and the palaces and forts 
            of Jaipur. This is great for those that like their travels organised with set journeys 
            and time to explore the cities. Our{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              female traveller safety guide for India
            </Link>{" "}
             will help you if you are travelling alone. See our{" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Travel Experiences for Solo Women
            </Link>
            {" "}or our{" "}
            <Link
              href="/tours/majestic-golden-triangle-tour"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Majestic Golden Triangle Tour
            </Link>
            {" "}which includes Delhi, Agra and Jaipur.
          </p>
        </div>
      </div>
    </section>
  );
}
