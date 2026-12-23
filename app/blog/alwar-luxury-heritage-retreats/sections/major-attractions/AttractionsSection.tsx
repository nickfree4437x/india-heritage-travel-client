"use client";

import Image from "next/image";

// Major attractions data
const cityData = [
  {
    name: "Bala Quila (Alwar Fort)",
    alt: "Bala Quila hilltop fort ramparts and Aravalli ridge views above Alwar, Rajasthan",
    description: (
      <>
        <a
          href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/bala-quila"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Bala Quila on Incredible India
        </a>{" "}
        crowns an Aravalli ridge more than 1,000 feet above Alwar. Built by Nikumbh Rajputs and
        fortified by Hasan Khan Mewati, its ramparts open 8:00 am to 4:00 pm (confirm local access).
      </>
    ),
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791787232/Alwar_fort_or_Bala_Quila_09_kfluio.jpg",
  },
  {
    name: "Alwar City Palace and Vinay Vilas",
    alt: "Alwar City Palace (Vinay Vilas Mahal) courtyard architecture in Alwar, Rajasthan",
    description: (
      <>
        Built in 1791 AD by Raja Bakhtawar Singh,{" "}
        <a
          href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/alwar-city-palace"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Alwar City Palace
        </a>{" "}
        blends Rajput and Mughal styles and houses the Government Museum upstairs (9:45 am to 5:15 pm,
        closed Mondays).
      </>
    ),
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791787293/City-Palace-Alwar_bsleut.jpg",
  },
  {
    name: "Moosi Maharani Ki Chhatri",
    alt: "Moosi Maharani Ki Chhatri two-storeyed pink sandstone cenotaph in Alwar, Rajasthan",
    description: (
      <>
        Built in 1815 CE by Maharaja Vinay Singh in memory of Raja Bakhtawar Singh and Moosi
        Maharani,{" "}
        <a
          href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/moosi-maharani-ki-chhatri"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Moosi Maharani ki Chhatri
        </a>{" "}
        glows in warm pink sandstone at dusk.
      </>
    ),
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791787426/Moosi-Maharani-Ki-Chhatri_lsepxg.jpg",
  },
  {
    name: "Siliserh Lake and Lake Palace",
    alt: "Siliserh Lake and heritage Lake Palace setting surrounded by Aravalli hills near Alwar",
    description: (
      <>
        Created in 1845 by Maharaja Vinay Singh,{" "}
        <a
          href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/siliserh-lake"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Siliserh Lake
        </a>{" "}
        was reported in Dec 2025 as{" "}
        <a
          href="https://www.freepressjournal.in/amp/india/historic-siliserh-lake-in-rajasthans-alwar-declared-ramsar-site-indias-wetland-count-rises-to-96"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Siliserh named a Ramsar site
        </a>
        , with a lakeside palace built for Queen Shila Devi.
      </>
    ),
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1789729383/Mattancherry_Palace_DSC_0899_zhxgy9.jpg",
  },
  {
    name: "Sariska Palace and the Jai Singh Legacy",
    alt: "Sariska Palace heritage retreat facade near Sariska Tiger Reserve, Alwar",
    description:
      "Built in 1892 under Maharaja Jai Singh near the Sariska forest edge. Amenities and management have changed over time, so confirm current operating status before booking.",
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791787652/images_sjuwmd.jpg",
  },
  {
    name: "Tijara Fort Palace",
    alt: "Tijara Fort Palace restored 19th century heritage hotel in Khairthal-Tijara near Alwar",
    description: (
      <>
        Located ~55 km north to east of Alwar in Khairthal Tijara district; begun in 1835 by Balwant
        Singh and opened as{" "}
        <a
          href="https://www.neemranahotels.com/tijara-fort-palace-alwar-rajasthan/about-us/about-us.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Tijara Fort Palace
        </a>{" "}
        in January 2016.
      </>
    ),
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791787841/images_1_ctpb8b.jpg",
  },
];

export default function CityBreakdown() {
  return (
    <section id="attractions" className="w-full bg-white py-2.5 md:py-5" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold tracking-wide text-[#2c2c2c]">
            Forgotten Palaces and Landmarks Worth Your Time
          </h2>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {cityData.map((city, index) => (
            <div
              key={`${city.name}-${index}`}
              className="group overflow-hidden transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-[200px] sm:h-[260px] bg-[#faf7f3] overflow-hidden">
                {city.image ? (
                  <Image
                    src={city.image}
                    alt={city.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light">
                    Image via wikipedia
                  </p>
                )}

                {/* City Name Overlay (Mobile) */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 md:hidden">
                  <h3 className="text-white text-[16px] font-semibold flex items-center gap-2">
                    {city.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="mt-2">
                <p className="text-[10px] sm:text-[11px] text-gray-600 font-light">
                  Image via wikipedia
                </p>

                {/* City Name (Desktop) */}
                <h3 className="hidden mt-3 md:flex text-[14px] md:text-[16px] font-bold text-[#2c2c2c] mb-2 items-center gap-2">
                  {city.name}
                </h3>

                {/* Description */}
                <p className="text-[12px] mt-2 md:mt-0 sm:text-[13px] leading-relaxed text-gray-600 font-light line-clamp-3 md:line-clamp-4">
                  {city.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
