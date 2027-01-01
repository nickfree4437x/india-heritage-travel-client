
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-1 sm:py-0 scroll-mt-20" id="kerala">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Kerala : Backwaters , Hill-stations and the South.
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            Kerala offers a different pace of travel with its quiet waters, greenery and coastline 
            which has some nice beaches and small towns. The famous backwaters of Alappuzha, also 
            called Alleppey, can be explored on a traditional houseboat through the coconut groves, 
            paddy fields and villages on the canals. Munnar is further inland and offers a cool 
            hill-station type area surrounded by tea plantations. Varkala is known for its cliffs 
            and the view down onto the Arabian Sea. These places make Kerala a great place to visit 
            for those wanting to combine nature and some relaxation. Visit the official{" "}
            <a
              href="https://www.keralatourism.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Kerala Tourism site
            </a>{" "}
            for other destinations.
          </p>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-4">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785136713/pexels-aravind-p-s-1808524778-32992107_bts154.jpg"
              alt="Kerala's lush backwaters and green landscapes"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via Pexels
          </p>
        </div>

        <div className="mb-1">
          <h2 className="text-[15px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide">
            Why It Works For Women Travellers
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            Kerala offers a variety of accommodation options and travel experiences, from well-known 
            hotels, to homestays, houseboat trips and other local excursions. This means that ladies 
            traveling either on their own or with friends have several options to choose from based 
            on their comfort level and budget. When booking a houseboat or homestay please read the 
            reviews and make sure you know what is included and what the travel plans are. Selecting 
            good accommodation and pre-planning your transfers makes life much easier. See our guide 
            to{" "}
            <Link
              href="/blog/solo-traveller"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              solo female travel in India
            </Link>{" "}
            if you are thinking of going it alone.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            <span className="font-medium">This is best for:</span> women who like nature, 
            peace, backwaters, tea plantations, coastlines and those doing their first 
            trip alone and want variety.
          </p>
        </div>
      </div>
    </section>
  );
}
