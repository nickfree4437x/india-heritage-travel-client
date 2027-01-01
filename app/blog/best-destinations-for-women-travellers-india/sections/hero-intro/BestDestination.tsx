
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-1 sm:py-1 scroll-mt-20" id="best-destinations">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Best Destinations For Women Travelers In India
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-4">
            If you ask different women what makes a destination worthwhile then you would probably 
            get some very varied responses. Some like well connected cities and easy transport links 
            whereas others like somewhere quiet, that has culture or somewhere to just potter around. 
            Therefore when talking about the best destinations in India for women travellers it’s not 
            really about having a definitive list. It’s all dependent upon what your own interests 
            are, how much travelling you have done and what type of trip you want to do.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-4">
            All across India there are various places like Rajasthan, Kerala, Goa and the hill stations 
            of the Himalayas that give a range of travel experiences and have varying degrees of 
            connectivity, accommodation and tourist facilities. It does make sense to think about this 
            prior to planning your trip especially if you are traveling on your own or going to India 
            for the first time. We at India Heritage Travel do take all this into consideration when 
            putting together itineraries for solo women travelers, mums and daughters and couples 
            wanting a well thought out trip but still keeping the flexibility. For those thinking of 
            traveling solo then our page on{" "}
            <Link
              href="/blog/solo-traveller"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              solo female travel in India
            </Link>{" "}
            might provide some food for thought. You may like to explore our
            {" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              personalised journeys for women travellers
            </Link>
            . The official{" "}
            <a
              href="https://www.incredibleindia.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
               Incredible India tourism portal
            </a>{" "}
            is also a good source of information on destinations and inspiration. 
            We will look at some destinations that might interest you and the 
            practicalities that will help you make up your mind about where to go.
          </p>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-4">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785123680/pexels-tanmoy-pal-3640736-19195635_wtkkhw.jpg"
              alt="Women exploring cultural and heritage destinations in India"
              fill
              sizes="100vw"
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
