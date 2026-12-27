import Link from "next/link";

const seasons = [
  {
    period: "November to February",
    verdict: "Best Overall Season",
    temps: "Jan average: 12.4°C to 29.2°C",
    notes:
      "Most comfortable daytime temperatures for walking between caves; December and January see the highest visitor numbers, so arrive early.",
  },
  {
    period: "October to March",
    verdict: "Shoulder Months",
    temps: "Warm afternoons, mild mornings",
    notes:
      "October retains post monsoon greenery and clear light; March stays pleasant early in the morning before afternoon heat builds.",
  },
  {
    period: "July to September (Monsoon)",
    verdict: "Lush Landscapes, Watch Footing",
    temps: "Jul average: 22.4°C to 30.1°C",
    notes:
      "Seasonal waterfalls flow across the Ajanta gorge and near Ellora Cave 29, though stone pathways and steps can become slippery during rain.",
  },
  {
    period: "April to June (Summer)",
    verdict: "Hot; Start at Opening Time",
    temps: "May average: 25.1°C to 39.6°C",
    notes:
      "Daytime highs approach 39 to 40°C across the Deccan plateau (Incredible India monthly averages). Visit as early as gates open and carry water.",
  },
];

export default function BestTimeSection() {
  return (
    <section id="best-time" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
          Best Time to Visit Ajanta and Ellora
        </h2>

        <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light mb-4 md:mb-6">
          <strong>November to February</strong> is the most comfortable window
          to visit both sites, combining dry skies with manageable daytime
          temperatures. For wider regional planning across seasons, compare the{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/best-time-to-visit-india"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            best time to visit India
          </Link>{" "}
          and{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/india-weather-by-month"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            India weather by month
          </Link>
          .
        </p>

        <div className="overflow-x-auto rounded-md border border-gray-200">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-[#faf8f5] border-b border-gray-200 text-[#2c2c2c] text-[14px] sm:text-[15px]">
                <th scope="col" className="p-3.5 font-semibold w-[22%]">
                  Season
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[22%]">
                  Conditions
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[24%]">
                  Temperature Benchmark
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[32%]">
                  What to Expect
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light">
              {seasons.map((season) => (
                <tr key={season.period} className="align-top">
                  <th
                    scope="row"
                    className="p-3.5 font-semibold text-[#2c2c2c]"
                  >
                    {season.period}
                  </th>
                  <td className="p-3.5 font-light text-[#7C5C38]">
                    {season.verdict}
                  </td>
                  <td className="p-3.5">{season.temps}</td>
                  <td className="p-3.5">{season.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
