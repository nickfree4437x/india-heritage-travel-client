
"use client";

export default function NearBySection() {
  return (
    <section className="w-full bg-white py-1 md:py-2 scroll-mt-20" id="heritage-experiences">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="
          text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1
        ">
          Best Experiences for a Thoughtful Heritage Traveller
        </h2>

        {/* Content - List Format */}
        <div className="space-y-2 text-gray-700">
          <ul className="space-y-2 pl-0">

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              Explore ancient port sites with a knowledgeable local
              guide who can explain archaeological remains, historical
              periods and their cultural significance.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              Visit a regional museum to understand how pottery,
              beads, coins and inscriptions reveal the history of
              ancient maritime trade. Check out the
              <a
                href="https://asi.nic.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                {" "}Archaeological Survey of India
              </a>
              {" "}for heritage and archaeological information.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              Observe nearby river mouths, lagoons and estuaries
              from permitted viewpoints to understand how coastal
              geography influenced ancient settlements and trade.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              Connect with local artisans and experience regional
              food traditions through responsible cultural and
              community-led activities.
            </li>

            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span>•</span>{" "}
              Photograph the landscapes and historic architecture,
              but avoid touching archaeological objects or climbing
              on protected structures. Follow local site rules to
              help preserve India's cultural heritage.
            </li>

          </ul>

          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            Discover more
            <a
              href="https://www.indiaheritagetravel.com/blog"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              {" "}Indian heritage travel guides and cultural experiences
            </a>
            {" "}with India Heritage Travel.
          </p>
        </div>
      </div>
    </section>
  );
}
