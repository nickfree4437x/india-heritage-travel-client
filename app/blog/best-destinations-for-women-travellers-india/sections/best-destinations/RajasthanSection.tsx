
"use client";

import Image from "next/image";
import Link from "next/link";

export default function HistorySection() {
  return (
    <section className="w-full bg-white py-3 sm:py-6 scroll-mt-20" id="rajasthan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Rajasthan: Jaipur, Udaipur and the Heritage circuit.
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            For those wanting to see India’s royal past, architecture and traditional way of life 
            then Rajasthan is the place to go. Jaipur - The Pink City - is a good base for this 
            with its City Palace, Amber Fort and bazaars of the old town. For further information 
            on Jaipur refer to the official{" "}
            <a
              href="https://www.tourism.rajasthan.gov.in/jaipur.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Rajasthan Tourism Guide to Jaipur.
            </a>
            Further south Udaipur offers a totally different atmosphere with its lake Pichola, 
            grand palaces and narrow streets surrounded by the Aravalli hills. It was founded 
            by Maharana Udai Singh II and became the historic capital of Mewar. This city is 
            one of the more recognised heritage sites in Rajasthan and certainly makes for a 
            memorable stop when visiting Rajasthan.
          </p>
        </div>

        {/* Image */}
        <div className="mb-2 md:mb-4">
          <div className="relative h-[280px] md:h-[420px] lg:h-[620px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1785136417/pexels-divyanshu-sujangarh-2146421119-34086724_mo6u5b.jpg"
              alt="Rajasthan heritage circuit featuring Jaipur and Udaipur's historic architecture"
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
           Why it works for women travellers
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2">
            Jaipur and Udaipur have been established tourist destinations and therefore have plenty 
            of hotels, transport and tours available as well as some lovely heritage places to stay 
            in. This allows you to pick what suits you and your budget. If you are a woman traveling 
            alone it might be wise to organise safe transport, stay in a good area and use a reputable 
            tour company. The Rajasthan Tourism site gives details on registered agencies and guides 
            for Jaipur and Udaipur. See our{" "}
            <Link
              href="/blog/female-travel-safety-guide-india"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Female Travel Safety Guide for India
            </Link>
            for more info.
          </p>
        </div>

        <div className="mb-1">
          <h2 className="text-[15px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide">
            Best for
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            First time visitors to India, solo travellers wanting to experience heritage and culture, 
            couples and those that enjoy palaces, forts, bazaars and historical buildings. For 
            something more personal please see our{" "}
            <Link
              href="/solo-women-travel"
              className="text-[#7C5C38] underline underline-offset-2 hover:text-[#5f452b] transition-colors"
            >
              Solo Women Travel Experience
            </Link> page.
          </p>
        </div>
      </div>
    </section>
  );
}
