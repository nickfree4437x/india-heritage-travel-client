
"use client";

export default function NearbyAttractions() {
  return (
    <section className="w-full bg-white py-2 md:py-2 scroll-mt-20" id="hidden-gems">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          Hidden Gems of Ancient Indian Port Cities
        </h2>

        {/* Content - List Format */}
        <div className="space-y-2 text-gray-700">
          <ul className="space-y-2 pl-0">

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <a
                href="https://whc.unesco.org/en/tentativelists/5918/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Lothal's ancient dockyard and warehouse remains
              </a>{" "}
              offer insights into the advanced maritime planning
              of the Indus Valley Civilization.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <a
                href="https://www.keralatourism.org/muziris/historical-sites/pattanam"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Pattanam's archaeological excavation site
              </a>{" "}
              reveals ancient wharf structures, pottery, beads
              and evidence of overseas trade, possibly linked
              to the historic port of Muziris.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <a
                href="https://www.keralatourism.org/muziris"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Lesser-known Muziris Heritage Project sites
              </a>{" "}
              include historic markets, museums, restored
              buildings and cultural landmarks across Kerala.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <a
                href="https://www.incredibleindia.gov.in/en/puducherry/puducherry/arikamedu"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Arikamedu near Ariyankuppam
              </a>{" "}
              is known for Roman pottery, coins, glassware
              and bead-making remains that reveal ancient
              Indo-Roman trade connections.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              <a
                href="https://whc.unesco.org/en/list/249/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Mahabalipuram's rock-cut mandapas and monolithic rathas
              </a>{" "}
              showcase remarkable Pallava architecture beyond
              its famous Shore Temple.
            </li>

          </ul>

          <p className="text-[12px] sm:text-[13px] md:text-[14.5px] font-light leading-relaxed text-justify">
            Discover more historical destinations and
            <a
              href="https://www.indiaheritagetravel.com/blog"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}heritage travel guides from India Heritage Travel
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
