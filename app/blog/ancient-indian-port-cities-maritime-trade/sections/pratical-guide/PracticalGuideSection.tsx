
"use client";

export default function IntroSection() {
  return (
    <section className="w-full bg-white py-1 md:py-2 scroll-mt-20" id="practical-travel-guide">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Heading */}
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-1">
          Practical Travel Guide
        </h2>

        {/* Best Time to Visit */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          Best Time to Visit
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            November to February is generally a comfortable period for
            exploring India's ancient port cities, with relatively
            cooler and drier weather across many coastal regions.
            March to May can be hot, while monsoon rainfall may affect
            road travel, outdoor visits and boating. Weather conditions
            vary by destination, so check the
            <a
              href="https://mausam.imd.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}India Meteorological Department's weather updates
            </a>
            {" "}before planning your trip.
          </p>
        </div>

        {/* How to Reach */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          How to Get There
        </h3>

        <div className="text-gray-700">
          <ul className="space-y-2 pl-0">

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Lothal:</strong>{" "}
              You can fly, take a train or drive to Ahmedabad first. Then you will need to hire a car or arrange some kind of road ride to the site. Look up
              <a
                href="https://www.gujarattourism.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Gujarat tourism for details.
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Pattanam (Muziris):</strong>{" "}
              Go through Kochi. From there, set up a road ride to Pattanam and the heritage 
              spots around it. The 
              <a
                href="https://www.keralatourism.org/muziris"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Muziris Heritage Project in Kerala has info.
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Arikamedu:</strong>{" "}
              Get to Puducherry, then grab a taxi or some transport to the ruins. Check 
              <a
                href="https://tourism.py.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Puducherry tourism for what you need.
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Tamluk:</strong>{" "}
              Use the railway and roads near the town. It is smart to sort out your ride ahead of time.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Bharuch and Sopara:</strong>{" "}
              Bharuch and Sopara: Plan your road and rail trip through the cities close by. After that, find local transport to reach these places.
            </li>

          </ul>
        </div>

        {/* Entry and Ticket Details */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide mt-2">
          Entry and Ticket Details
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Not every old archaeological site works like a tourist spot with a ticket booth and 
            set opening hours. The cost to enter, the rules about where you can go and the services 
            that visitors get can be different. Some places may even be off‑limits. Before you go, 
            make sure you ask the
            <a
              href="https://asi.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Archaeological Survey of India
            </a>
            {" "}or the state archaeology office, the tourism office or whoever runs the site.
          </p>
        </div>

        {/* Indicative Travel Costs */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          Rough Travel Costs
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            A day guided tour might cost one person somewhere between ₹2,000 and ₹6,000. A full day 
            out on a heritage trip could run from ₹5,000 to ₹14,000.. A two-day premium journey with 
            boutique stays and personal touches can go from ₹15,000 to ₹45,000 or more. What you 
            actually pay depends on the season, how many people are in your group, the type of hotel, 
            how far you travel and what is included. Flights and transfers between cities can add a 
            lot to your budget. Check the prices with local operators before you book.
          </p>
        </div>

        {/* Safety */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          Safety
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Wear clothing and walking shoes and carry drinking water, sunscreen and a hat during outdoor 
            visits. It is important to keep medication with you, to follow local safety guidelines and 
            to avoid touching archaeological remains or entering restricted areas.
          </p>
        </div>

        {/* Internal Link */}
        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed">
          Explore
          <a
            href="https://indiaheritagetravel.com/blog/indian-traveller-guide"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            {" "}India heritage travel guides
          </a>
          {" "}to plan your next historical journey.
        </p>

      </div>
    </section>
  );
}
