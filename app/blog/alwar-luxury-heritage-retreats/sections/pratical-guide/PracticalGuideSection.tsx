"use client";

export default function IntroSection() {
  return (
    <section id="practical-guide" className="w-full bg-white py-2.5 md:py-1 md:mt-0 -mt-2" style={{ scrollMarginTop: "80px" }}>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          md:mb-1 
        ">
          Practical Travel Guide
        </h2>

        {/* Heading */}
        <h3 className="
          text-[14px] md:text-[16px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
        ">
          Best Time to Visit
        </h3>

        {/* Content */}
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            October to March brings the most comfortable weather for sightseeing and heritage stays.
            Summers are hot (with temperatures around 41°C), and most rainfall falls in July and
            August. March to May improves dry season wildlife visibility in Sariska, though you should
            plan for midday heat; during the monsoon, Sariska&apos;s core zones (Zones 1 to 3) typically
            close (in 2025, core zones closed from July through September and reopened on 1 October,
            while outer ranges remained open).
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h3 className="
          text-[14px] md:text-[16px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
        ">
          How to Reach
        </h3>

        {/* Content - List Format */}
        <div className="space-y-2 text-gray-700">
          <ul className="space-y-2 pl-0">
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> By Rail: Alwar Junction lies on the Delhi to Jaipur railway line.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> By Road: Roughly 150 km from both Delhi and Jaipur (guides quote 142 to 165 km; allow 3 to 4 hours by road). An 86.13 km{" "}
              <a
                href="https://www.patrika.com/en/alwar-news/rajasthan-s-new-expressway-86km-greenfield-highway-to-slash-delhi-jaipur-travel-time-by-one-hour-20492428"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
              >
                new Delhi to Jaipur expressway
              </a>{" "}
              greenfield connector passing Alwar was reported 40% complete in April 2026; check opening status before travel.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> By Air: Nearest airports are Delhi IGI (about 143 km) and Jaipur (about 150 km).
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Local Transport: A private car with driver is the most practical way to reach Siliserh, Kesroli, Tijara, and Sariska.
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
        {/* Heading */}
        <h3 className="
          text-[14px] md:text-[16px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
        ">
          Entry and Ticket Details
        </h3>

        {/* Content */}
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            The{" "}
            <a
              href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/alwar-government-museum"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Government Museum Alwar
            </a>{" "}
            inside the City Palace is listed open 9:45 am to 5:15 pm and closed on Mondays. Bala Quila lists 8:00 am to 4:00 pm (confirm local access rules), Bhangarh Fort has free ASI entry from sunrise to sunset only, and Sariska requires advance permits via the Rajasthan Forest Department booking portal confirm current fees and timings before travel.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h3 className="
          text-[14px] md:text-[16px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
        ">
          Suggested Duration
        </h3>

        {/* Content */}
        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Minimum: 2 days / 1 night. Recommended: 2 nights, pairing one of the Alwar luxury heritage hotels with a Sariska safari.
          </p>
        </div>
      </div>

    </section>
  );
}
