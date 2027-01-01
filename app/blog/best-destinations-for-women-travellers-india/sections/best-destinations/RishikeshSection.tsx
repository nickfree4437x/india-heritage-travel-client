
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-0 sm:py-5 scroll-mt-20" id="rishikesh">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Rishikesh : The Spiritual Heart Of The Himalayas.
          </h2>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-3">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785137067/pexels-yogavidyamandiram-34060996_id67nr.jpg"
              alt="Yoga and spiritual experiences along the Ganga in Rishikesh"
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
            Rishikesh, located in the foothills of the Himalayas on the banks of the Ganga, is famous 
            for its spiritual feel, Yoga centers and Meditation retreats. People come here from all 
            over India and other countries to attend the Yoga classes, spend time at the ashrams and 
            enjoy the peace by the river. One can walk through the ghats, see places like Parmarth 
            Niketan and Triveni Ghat and just hang out in the cafes and shops. It’s easy to get 
            caught up in the place and extend your stay. The{" "}
            <a
              href="https://www.uttarakhandtourism.gov.in/destination/rishikesh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Uttarakhand Tourism site
            </a>{" "}
            gives more information on what else there is to do.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            <span className="font-semibold">
              Why It Works for Women Travellers:
            </span>{" "}
            Why It Works for Women Travellers: There is a good network of Ashrams, Yoga schools, 
            Guesthouses and Wellness retreats in Rishikesh that allows women travellers either 
            solo or with friends to structure their trip however they wish. Choose from a retreat, 
            groups or independent sightseeing based on your interests. When making a booking check 
            the reviews, what the retreat entails and where it is located. If you think you may be 
            out late at night, it’s a good idea to book your onward travel too. See our{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Female Travel Safety Guide
            </Link> for India.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            <span className="font-semibold">Best For:</span> wellness-seekers, yoga and meditation 
            lovers, first-timers and those who want a slower pace on their trip to India along with 
            some heritage sites
          </p>
        </div>
      </div>
    </section>
  );
}
