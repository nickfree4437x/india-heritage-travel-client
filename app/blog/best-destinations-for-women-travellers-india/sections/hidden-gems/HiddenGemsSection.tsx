
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-0 sm:py-5 scroll-mt-20" id="hidden-gems">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Hidden gems - Pondicherry, Nainital and the North-East.
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785138074/pexels-ravikant-34792711_buvykc.jpg"
              alt="Scenic destination in India showcasing its natural and cultural beauty"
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
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            There are some other interesting places to visit beyond the usual tourist spots in India. 
            The French quarter in Pondicherry is great for walking around seeing all the old colonial 
            style buildings and enjoying the colour and cafes. Further up North, Nainital is good 
            for a trip to the hills around Naini lake where one can boat and walk by the lake and 
            see the Kumaon hills. Majuli in Assam is special because of the Vaishnavite Sattras which 
            have been there for hundreds of years and help to keep Assamese culture alive with their 
            music, dance, theatre and masks. To find out more about Pondicherry’s heritage see the 
            official{" "}
            <a
              href="https://www.incredibleindia.gov.in/en/puducherry/puducherry/the-french-quarter"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Incredible India guide to the French quarter
            </a>
            . See the{" "}
            <a
              href="https://www.uttarakhandtourism.gov.in/explore/nainital"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Uttarakhand Tourism guide for info on Nainital
            </a>
            , and read up on{" "}
            <a
              href="https://assamtourism.gov.in/Majuli-Island.php"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Majuli via the Assam Tourism site.
            </a>
            .
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mt-2">
            Women travellers wanting to visit these places can pick what appeals to them - heritage 
            walks in Pondicherry, a more relaxed time around Nainital Lake or an insight into the 
            culture of Majuli. Each destination needs some thought especially with regards to local 
            transport and accommodation. Our{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Female Travel Safety Guide for India
            </Link>{" "}
            gives some good hints if you are travelling solo.
          </p>
        </div>
      </div>
    </section>
  );
}
