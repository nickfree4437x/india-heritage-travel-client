"use client";

const ticketData = [
  {
    site: "Lake palace",
    indian: (
      <>
        <a
          href="https://www.incredibleindia.gov.in/en/rajasthan/alwar/siliserh-lake"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Siliserh Lake
        </a>{" "}
        Palace, a former royal lodge overlooking Siliserh Lake
      </>
    ),
    foreign: "Romantic weekends, sunsets, birdwatchers",
  },
  {
    site: "Hill fort",
    indian: (
      <>
        <a
          href="https://www.neemranahotels.com/hill-fort-kesroli-alwar-rajasthan/history/about-us.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Hill Fort Kesroli history
        </a>
        : 14th century fort ~10 km NE of Alwar, opened 1998
      </>
    ),
    foreign: "Atmosphere seekers, history lovers, photography",
  },
  {
    site: "Fort palace",
    indian: (
      <>
        <a
          href="https://www.neemranahotels.com/tijara-fort-palace-alwar-rajasthan/about-us/about-us.html"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Tijara Fort Palace
        </a>{" "}
        (started 1835, opened Jan 2016), ~55 km NE in{" "}
        <a
          href="https://en.wikipedia.org/wiki/Khairthal-Tijara_district"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Khairthal Tijara district
        </a>
      </>
    ),
    foreign: "Comfort and polish on a Delhi road trip",
  },
  {
    site: "Luxury sanctuary & forest stays",
    indian: (
      <>
        <a
          href="https://www.aman.com/resorts/amanbagh"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
        >
          Amanbagh
        </a>{" "}
        in Ajabgarh near Bhangarh, plus Sariska retreats (verify Sariska Palace status)
      </>
    ),
    foreign: "Ultra luxury wellness or tiger safari stays",
  },
];

export default function TicketPricesSection() {
  return (
    <section id="heritage-hotels" className="bg-white py-0 sm:py-4" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-6">

        {/* Heading */}

        <div className="max-w-6xl mb-2 md:mb-4">

          <h2 className="text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1">
            Alwar Luxury Heritage Hotels: Where to Stay
          </h2>

          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-gray-700 text-justify">
            Choosing between Alwar luxury heritage hotels is the heart of the journey. Stays range
            from lakeside lodges and a 14th century hill fort near Alwar city to Neemrana&apos;s Tijara
            Fort Palace (carved into Khairthal Tijara district in August 2023) and Amanbagh in
            Ajabgarh near Bhangarh. Standards, access, and rates vary, so we confirm current details
            before recommending a property.
          </p>

        </div>

        {/* Table */}

        <div className="overflow-x-auto rounded-sm bg-white">

          <table className="min-w-full border-collapse">

            <thead>

              <tr className="bg-[#9A6A2F] text-white">

                <th className="px-6 py-3 text-left text-[12px] md:text-[13px] font-[400]">
                  Type
                </th>

                <th className="px-6 py-3 text-left text-[12px] md:text-[13px] font-[400]">
                  Examples
                </th>

                <th className="px-6 py-3 text-left text-[12px] md:text-[13px] font-[400] whitespace-nowrap">
                  Best for
                </th>

              </tr>

            </thead>

            <tbody>

              {ticketData.map((item, index) => (

                <tr
                  key={item.site}
                  className={`border-b border-[#eee3d7] hover:bg-[#faf6f1] transition ${index % 2 === 0 ? "bg-white" : "bg-[#fcfbf9]"
                    }`}
                >

                  <td className="px-6 py-3 text-[12px] md:text-[13px] font-light text-[#2c2c2c] whitespace-nowrap">
                    {item.site}
                  </td>

                  <td className="px-6 py-3 text-[12px] md:text-[13px] font-light text-gray-700 whitespace-nowrap">
                    {item.indian}
                  </td>

                  <td className="px-6 py-3 text-[12px] md:text-[13px] font-light text-gray-700 whitespace-nowrap">
                    {item.foreign}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </section>
  );
}
