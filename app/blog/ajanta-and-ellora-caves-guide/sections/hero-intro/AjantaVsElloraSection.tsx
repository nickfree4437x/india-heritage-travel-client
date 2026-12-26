const comparisonRows = [
  {
    feature: "Historical Period",
    ajanta: "c. 2nd century BCE to 6th century CE (Satavahana & Vakataka)",
    ellora: "c. 6th to 11th century CE (Kalachuri, Chalukya, Rashtrakuta, Yadava)",
  },
  {
    feature: "Religions",
    ajanta: "Exclusively Buddhist (30 caves)",
    ellora: "Buddhist (1 to 12), Hindu (13 to 29) & Jain (30 to 34)  34 caves",
  },
  {
    feature: "Signature Highlight",
    ajanta: "Natural pigment narrative murals & chaitya halls (Caves 1, 2, 16, 17, 19, 26)",
    ellora: "Kailasa Temple (Cave 16), the vast monolithic rock cut Shiva temple",
  },
  {
    feature: "Distance from Chhatrapati Sambhajinagar",
    ajanta: "~100 to 105 km northeast (2 to 3 hours by road + site shuttle)",
    ellora: "~30 km northwest (45 to 60 minutes by road)",
  },
  {
    feature: "Weekly Closed Day",
    ajanta: "Closed Monday",
    ellora: "Closed Tuesday",
  },
  {
    feature: "Time Needed on Site",
    ajanta: "3 to 4 hours (plus shuttle transfer and gorge walk)",
    ellora: "3 to 4 hours (or half a day with Caves 16, 10 and 30 to 34)",
  },
  {
    feature: "Walking & Terrain",
    ajanta: "Stepped stone pathways and slopes along a horseshoe ravine",
    ellora: "Spread along a ~2 km cliff beside a road; easier road level access",
  },
];

export default function AjantaVsElloraSection() {
  return (
    <section id="ajanta-vs-ellora" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-1">
          Ajanta vs Ellora: Which Is Which
        </h2>

        <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-4">
           Even though they tend to be lumped together, Ajanta and Ellora are actually 100
           km away from each other and represent two different periods in the rock cut art in India.
            While Ajanta is noted for its paintings in the interiors that overlook a peaceful river gorge,
             Ellora is known for its massive stone sculptures that belong to three different religions.
              For those who can afford to spend only one day, most people prefer Ellora due to its closeness 
              to Chhatrapati Sambhajinagar.
        </p>

        <div className="overflow-x-auto rounded-md border border-gray-200">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="bg-[#faf8f5] border-b border-gray-200 text-[#2c2c2c] text-[14px] sm:text-[15px]">
                <th scope="col" className="p-3.5 font-semibold w-[22%]">
                  Feature
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[39%]">
                  Ajanta Caves
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[39%]">
                  Ellora Caves
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[12.5px] sm:text-[14px] text-gray-700 font-light">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="align-top">
                  <th
                    scope="row"
                    className="p-3.5 font-semibold text-[#2c2c2c] bg-white"
                  >
                    {row.feature}
                  </th>
                  <td className="p-3.5">{row.ajanta}</td>
                  <td className="p-3.5">{row.ellora}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
