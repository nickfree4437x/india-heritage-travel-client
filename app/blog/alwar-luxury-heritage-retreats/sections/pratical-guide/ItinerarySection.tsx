"use client";

const ticketData = [
  {
    site: "8:00 AM",
    indian: "Private chauffeur pick's up from Delhi or Jaipur (or from your Alwar hotel)",
  },
  {
    site: "11:00 AM",
    indian: "City Palace Museum and Sheesh Mahal",
  },
  {
    site: "12:30 PM",
    indian: "Moosi Maharani Ki Chhatri",
  },
  {
    site: "1:15 PM",
    indian: "Lunch with Alwar ka mawa for dessert",
  },
  {
    site: "3:00 PM",
    indian: "Siliserh Lake and Lake Palace, with a boat ride",
  },
  {
    site: "5:30 PM",
    indian: "Sunset tea on the terrace; return journey",
  },
];

export default function TicketPricesSection() {
  return (
    <section id="itineraries" className="bg-white py-0 sm:py-0" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-5">

        {/* Heading */}

        <div className="max-w-6xl mb-2 md:mb-4">

          <h2 className="text-[16px] sm:text-[20px] md:text-[22px]
          font-semibold
          text-[#2c2c2c]
          tracking-wide
          mb-1">
            Suggested Itineraries
          </h2>

          <h3 className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-gray-700 text-justify">
            One Day Alwar Heritage Itinerary
          </h3>

        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-sm bg-white mb-4 md:mb-5">

          <table className="min-w-full border-collapse">

            <thead>

              <tr className="bg-[#9A6A2F] text-white">

                <th className="px-6 py-3 text-left text-[12px] md:text-[13px] font-[400]">
                  Time
                </th>

                <th className="px-6 py-3 text-left text-[12px] md:text-[13px] font-[400]">
                  Plan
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

                </tr>

              ))}

            </tbody>

          </table>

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
          Two Day Palaces and Tigers Escape (Recommended)
        </h3>

        {/* Content - List Format */}
        <div className="space-y-2 text-gray-700">
          <ul className="space-y-2 pl-0">
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Day 1: Drive from Delhi or Jaipur (allowing 3 to 4 hours) to visit the City Palace Museum (closed Mondays) and Moosi Maharani Ki Chhatri, then check in to your chosen Alwar luxury heritage hotel Siliserh Lake Palace, Hill Fort Kesroli, Tijara Fort Palace, or Amanbagh for sunset views and a private dinner.
            </li>
            <li className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify list-none">
              <span className="font-light">•</span> Day 2: Early morning wildlife safari in Sariska Tiger Reserve followed by a late breakfast, then visit Pandu Pol or Bhangarh Fort during daylight hours (before sunset). Extend to three days to add Bala Quila, Abhaneri&apos;s Chand Baori, or Neemrana Fort Palace.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}