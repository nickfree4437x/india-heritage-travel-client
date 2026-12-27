"use client";

import Image from "next/image";

export default function HistorySection() {
  return (
    <section id="history" className="w-full bg-white py-0.5 md:py-0" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            A Short History of Alwar's Royal Heritage
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            Alwar&apos;s past stretches back to the ancient Matsya kingdom and later rule by Rajput
            clans such as the Nikumbhs and Yaduvanshis. Nikumbh Rajputs built{" "}
            <a
              href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/bala-quila"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Bala Quila on Incredible India
            </a>{" "}
            above the town, a hilltop fortress later strengthened by Hasan Khan Mewati in the 16th century.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            The modern princely state of Alwar was founded in 1775 when Pratap Singh Naruka captured
            Bala Quila on 23 November 1775 and established his capital. Under his successor Bakhtawar
            Singh - who commissioned the City Palace in 1791 - Alwar entered into a treaty of alliance
            with the East India Company in 1803, making it one of the early Rajput states to join
            that framework.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            In 1815, Maharaja Vinay Singh built Moosi Maharani Ki Chhatri, and in 1845 he dammed a
            stream to create Siliserh Lake. Maharaja Jai Singh (who reigned from 1893 to 1937) later
            commissioned a royal hunting lodge at Sariska; local accounts also associate early
            20th century landmarks such as Vijai Mandir Palace (1918) and Jai Samand Lake (1910) with
            his era. Alwar later merged into the Matsya Union in 1948 and Greater Rajasthan in 1949.
          </p>
        </div>

        {/* Image */}
        <div className="mb-0">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1791787090/pexels-shantanu09-7036815_z8anip.jpg"
              alt="Heritage palace and lake landscape reflecting Alwar princely state history in Rajasthan"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via pexels
          </p>
        </div>
      </div>
    </section>
  );
}