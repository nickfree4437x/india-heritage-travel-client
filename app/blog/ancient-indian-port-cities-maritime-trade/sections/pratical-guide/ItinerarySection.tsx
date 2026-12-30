
"use client";

const ticketData = [
  {
    site: "Day 1 – Morning",
    plan: (
      <>
        Start at{" "}
        <a
          href="https://www.keralatourism.org/muziris/historical-sites/pattanam"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline font-normal text-[#7C5C38] underline"
        >
          the Pattanam site
        </a>{" "}
        with a local guide or heritage expert you have set up ahead of time.
      </>
    ),
    why: "Get a feel for what has been dug up and how Pattanam might link to the old port of Muziris.",
  },
  {
    site: "Day 1 – Afternoon",
    plan: (
      <>
        I recommend exploring the selected sites of the{" "}
        <a
          href="https://www.keralatourism.org/muziris"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline font-normal text-[#7C5C38] underline"
        >
          Muziris Heritage Project
        </a>
        , according to the opening hours.
      </>
    ),
    why: "Discover the maritime history of the region, its heritage monuments and the cultural connections that tie it together.",
  },
  {
    site: "Day 1 – Evening",
    plan: "Stay at a heritage boutique hotel in the Kochi region. Enjoy traditional Kerala cuisine, which is truly unforgettable.",
    why: "After a day of exploring,. Experience the regions local food culture, which will leave you satisfied.",
  },
  {
    site: "Day 2 – Morning",
    plan: (
      <>
        Walk around{" "}
        <a
          href="https://www.indiaheritagetravel.com/blog/fort-kochi-boutique-hotels"
          className="hover:underline font-normal text-[#7C5C38] underline"
        >
          Fort Kochi
        </a>{" "}
        with a guide who lives there. Learn about the sea trade and the mix of cultures that shaped the place.
      </>
    ),
    why: "See how Kochis trade routes grew and how its culture took shape over the years.",
  },
  {
    site: "Day 2 – Afternoon",
    plan: "You will enjoy an waterfront visit with a responsible local operator or visit a regional museum.",
    why: "You can connect the regions maritime landscape with its present‑day coastal life.",
  },
];

export default function TicketPricesSection() {
  return (
    <section className="bg-white py-2 sm:py-4 scroll-mt-20" id="suggested-itinerary">
      <div className="max-w-6xl mx-auto px-4 md:px-7">

        {/* Heading */}
        <div className="max-w-6xl mb-1 md:mb-2">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-1">
            Suggested Plan: Two Days Exploring Keralas Sea History
          </h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-sm bg-white mb-4 md:mb-5">

          <table className="min-w-full border-collapse">

            <thead>
              <tr className="bg-[#9A6A2F] text-white">

                <th
                  scope="col"
                  className="px-4 md:px-6 py-3 text-left text-[12px] md:text-[13px] font-normal"
                >
                  Day / Time
                </th>

                <th
                  scope="col"
                  className="px-4 md:px-6 py-3 text-left text-[12px] md:text-[13px] font-normal"
                >
                  Plan
                </th>

                <th
                  scope="col"
                  className="px-4 md:px-6 py-3 text-left text-[12px] md:text-[13px] font-normal"
                >
                  Why It Works
                </th>

              </tr>
            </thead>

            <tbody>
              {ticketData.map((item, index) => (

                <tr
                  key={item.site}
                  className={`border-b border-[#eee3d7] hover:bg-[#faf6f1] transition ${
                    index % 2 === 0 ? "bg-white" : "bg-[#fcfbf9]"
                  }`}
                >

                  <td className="px-4 md:px-6 py-3 text-[12px] md:text-[13px] font-light text-[#2c2c2c] whitespace-nowrap align-top">
                    {item.site}
                  </td>

                  <td className="px-4 md:px-6 py-3 text-[12px] md:text-[13px] font-light text-gray-700 whitespace-normal min-w-[220px] align-top">
                    {item.plan}
                  </td>

                  <td className="px-4 md:px-6 py-3 text-[12px] md:text-[13px] font-light text-gray-700 whitespace-normal min-w-[200px] align-top">
                    {item.why}
                  </td>

                </tr>

              ))}
            </tbody>

          </table>

        </div>

        {/* Additional Internal Link */}
        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed">
          For travel inspiration, explore our{" "}
          <a
            href="https://indiaheritagetravel.com/blog/indian-traveller-guide"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            India heritage travel guides.
          </a>.
        </p>

      </div>
    </section>
  );
}
