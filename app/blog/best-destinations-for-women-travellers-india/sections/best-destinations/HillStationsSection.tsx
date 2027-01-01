
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-0 sm:py-5 scroll-mt-20" id="hill-stations">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Himachal Pradesh and The Himalayan Hill Stations.
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785137626/pexels-matthew-solomon-1926194-31346694_p4bptq.jpg"
              alt="Himalayan mountain scenery in Himachal Pradesh"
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
            If you like mountains more than the hustle-bustle of cities then Himachal Pradesh will be 
            a welcome change. Shimla has some nice colonial architecture and great views of the 
            mountains. Manali is famous for its valleys, rivers and snow-capped peaks. The other hills 
            stations such as Dharamshala and McLeod Ganj give you a chance to experience the Himalayan 
            mountains from a different angle with their Tibetan culture, monasteries and view of the 
            Dhauladhar range. There is something for everyone here whether it be shopping, nature or 
            just taking some time out from the main tourist routes. More info can be found at the 
            official{" "}
            <a
              href="https://himachaltourism.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Himachal Tourism website
            </a>
            .
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            <span className="font-semibold">Why it works for women travellers:</span>{" "}
            The popular hill-stations like Shimla, Manali and Dharamshala have all the tourist 
            infrastructure, accommodation and transport facilities. Women travelling alone or 
            with friends can either go on an organised tour or do their own thing. However some 
            planning is required for a mountain trip. Find out what the weather and roads are 
            like, get hold of good transport and accommodation and stay away from unknown trails. 
            See our{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
               Female Travel Safety Guide for India
            </Link> for more info
            .
            {" "}
            <span className="font-semibold">Best For:</span> This is best suited to those who love nature, 
            mountains, trekking and women who want a break from the usual tourist spots in India.
          </p>
        </div>
      </div>
    </section>
  );
}
