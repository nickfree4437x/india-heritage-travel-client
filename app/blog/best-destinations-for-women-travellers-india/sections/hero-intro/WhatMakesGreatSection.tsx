
"use client";

import Link from "next/link";

export default function IntroSection() {
  return (
    <section className="w-full bg-white py-0 md:py-0 scroll-mt-20" id="what-makes-a-destination-great">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          What makes a destination great for women travellers?
        </h2>

        {/* Content */}
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-4">
            When choosing a destination as a lady traveller it’s not just about the places of 
            interest but other factors like good transport, accommodation, tourist areas that 
            are easy to get around in and someone to ask questions to should all play a part. 
            If travelling alone or to India for the first time then consider if the places that 
            you want to see are easy to get to. There is no destination that is without some kind 
            of risk so do your research and plan accordingly.
          </p>

          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            The regions of Rajasthan, Goa, Kerala, Uttarakhand and Karnataka all offer something 
            different to a woman traveller - whether it is a historic city, a beach, hills or a 
            more natural experience. It depends what suits your interests, travel style and budget 
            at the time. For those travelling alone we have some suggestions.{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              female Travel Safety Guide to India 
            </Link>{" "}
            covers some useful points to consider both before and during your trip. 
            Have a look at our{" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              travel experiences for solo women
            </Link>{" "}
            for more info on planning a well thought out trip. The official{" "}
            <a
              href="https://www.incredibleindia.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Incredible India Tourism site
            </a>{" "}
            is another good place to start for general information.
          </p>
        </div>
      </div>
    </section>
  );
}
