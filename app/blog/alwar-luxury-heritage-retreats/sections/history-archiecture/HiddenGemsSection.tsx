"use client";

export default function NearbyAttractions() {
  return (
    <section id="hidden-gems" className="w-full bg-white py-0 md:py-2" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          Hidden Gems
        </h2>

        {/* Content - List Format */}
        <div className="space-y-2 text-gray-700">
          <ul className="space-y-2 pl-0">
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Bala Quila ridge views. Listed hours are 8:00 am to 4:00 pm; check local access rules before heading up the hill road.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Moosi Maharani Ki Chhatri during twilight. Soft light casts a warm glow on the pink sandstone cenotaph built in 1815 CE, with fewer crowds.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Jai Samand Lake. A peaceful lakeside setting for sunset walks, traditionally associated with Maharaja Jai Singh&apos;s early 20th century reign.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Pandu Pol. A natural spring and Hanuman temple tucked inside the Sariska forest landscape.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Garbhaji waterfall. A seasonal cascade near Alwar, best experienced during the monsoon months.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Bhangarh Fort ruins. Listed on the{" "}
              <a
                href="https://www.rajasthandirect.com/tourism/forts-and-monuments/bhangarh-fort/bhangarh-fort-asi-notice"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
              >
                ASI page for Bhangarh
              </a>{" "}
              in Rajgarh tehsil with free entry and access strictly restricted to sunrise to sunset.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}