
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
          How to Reach
        </h3>

        <div className="text-gray-700">
          <ul className="space-y-2 pl-0">

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Lothal:</strong>{" "}
              Reach Ahmedabad by air, train or road, then arrange
              a road transfer to the archaeological site.
              Explore
              <a
                href="https://www.gujarattourism.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Gujarat tourism information
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Pattanam (Muziris):</strong>{" "}
              Travel via Kochi and arrange local road transport
              to Pattanam and nearby heritage sites.
              Refer to
              <a
                href="https://www.keralatourism.org/muziris"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Kerala's Muziris Heritage Project
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Arikamedu:</strong>{" "}
              Reach Puducherry and arrange a local taxi or
              transport to the archaeological site.
              Check
              <a
                href="https://tourism.py.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Puducherry tourism information
              </a>.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Tamluk:</strong>{" "}
              Travel via the nearby railway and road network,
              arranging local transport in advance.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <strong className="font-medium">Bharuch and Sopara:</strong>{" "}
              Plan road and rail connections through nearby
              regional cities, followed by local transport
              to the historical locations.
            </li>

          </ul>
        </div>

        {/* Entry and Ticket Details */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide mt-2">
          Entry and Ticket Details
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Not all ancient archaeological sites operate like
            conventional tourist attractions with ticket counters
            and fixed visiting hours. Entry fees, access rules
            and visitor facilities vary, and some locations may
            have restricted access. Before visiting, check with
            the
            <a
              href="https://asi.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Archaeological Survey of India
            </a>
            {" "}or the relevant state archaeology department,
            tourism authority or site management.
          </p>
        </div>

        {/* Indicative Travel Costs */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          Indicative Travel Costs
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Indicative costs per person may range from ₹2,000–6,000
            for a half-day guided visit, ₹5,000–14,000 for a
            one-day private heritage outing and ₹15,000–45,000+
            for a two-day premium trip with boutique accommodation
            and personalised experiences. Actual costs depend on
            the season, group size, hotel category, travel distance
            and included services. Flights and intercity transfers
            may add significantly to the overall budget. Confirm
            current prices with local operators before booking.
          </p>
        </div>

        {/* Safety */}
        <h3 className="text-[14px] md:text-[16px] font-semibold text-[#2c2c2c] tracking-wide">
          Safety
        </h3>

        <div className="text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Wear comfortable clothing and walking shoes, and
            carry drinking water, sunscreen and a hat during
            outdoor visits. Keep essential medication with you,
            follow local safety guidelines and avoid touching
            archaeological remains or entering restricted areas.
          </p>
        </div>

        {/* Internal Link */}
        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed">
          Explore more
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
