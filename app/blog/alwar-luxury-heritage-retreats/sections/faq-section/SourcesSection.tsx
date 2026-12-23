"use client";

const sources = [
  {
    label: "Incredible India (Ministry of Tourism) — Bala Quila, Alwar",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/bala-quila",
  },
  {
    label: "Incredible India (Ministry of Tourism) — Alwar City Palace",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/alwar-city-palace",
  },
  {
    label: "Incredible India (Ministry of Tourism) — Moosi Maharani Ki Chhatri",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/moosi-maharani-ki-chhatri",
  },
  {
    label: "Incredible India (Ministry of Tourism) — Siliserh Lake, Alwar",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/siliserh-lake",
  },
  {
    label: "Incredible India (Ministry of Tourism) — Bhangarh Fort",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/bhangarh-fort",
  },
  {
    label: "Incredible India (Ministry of Tourism) — Alwar Government Museum",
    url: "https://www.incredibleindia.gov.in/en/rajasthan/alwar/alwar-government-museum",
  },
  {
    label: "National Tiger Conservation Authority (NTCA) — Sariska Tiger Reserve Profile",
    url: "https://ntca.gov.in/assets/uploads/briefnote/sariska.pdf",
  },
  {
    label: "Free Press Journal (Dec 2025) — Siliserh Lake declared a Ramsar site",
    url: "https://www.freepressjournal.in/amp/india/historic-siliserh-lake-in-rajasthans-alwar-declared-ramsar-site-indias-wetland-count-rises-to-96",
  },
  {
    label: "News on AIR — 18 years of tiger reintroduction in Sariska Tiger Reserve",
    url: "https://newsonair.gov.in/union-minister-bhupender-yadav-congratulates-on-completion-of-18-years-of-tiger-reintroduction-in-sariska-tiger-reserve/",
  },
  {
    label: "The Print — Rajasthan tiger population rises to 149",
    url: "https://theprint.in/india/rajasthans-tiger-population-rises-to-149-ranthambore-houses-nearly-50-pc-of-them/2999019/",
  },
  {
    label: "Rajasthan Direct — Bhangarh Fort ASI notice",
    url: "https://www.rajasthandirect.com/tourism/forts-and-monuments/bhangarh-fort/bhangarh-fort-asi-notice",
  },
  {
    label: "Neemrana Hotels — Hill Fort Kesroli, Alwar",
    url: "https://www.neemranahotels.com/hill-fort-kesroli-alwar-rajasthan/history/about-us.html",
  },
  {
    label: "Neemrana Hotels — Tijara Fort Palace, Alwar",
    url: "https://www.neemranahotels.com/tijara-fort-palace-alwar-rajasthan/about-us/about-us.html",
  },
  {
    label: "Neemrana Hotels — Fort Palace Neemrana",
    url: "https://neemranahotels.com/fort-palace-neemrana",
  },
  {
    label: "Aman Resorts — Amanbagh, Ajabgarh",
    url: "https://www.aman.com/resorts/amanbagh",
  },
  {
    label: "Wikipedia — Khairthal-Tijara District",
    url: "https://en.wikipedia.org/wiki/Khairthal-Tijara_district",
  },
  {
    label: "Patrika (2024) — Rajasthan 86 km greenfield expressway cutting Delhi–Jaipur travel time",
    url: "https://www.patrika.com/en/alwar-news/rajasthan-s-new-expressway-86km-greenfield-highway-to-slash-delhi-jaipur-travel-time-by-one-hour-20492428",
  },
];

export default function SourcesSection() {
  return (
    <section id="sources" className="w-full bg-white py-4 md:py-5 border-t border-[#e8e2dc]" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-3">
          Sources and Last Reviewed
        </h2>

        {/* Last reviewed note */}
        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed mb-4">
          <span className="font-semibold">Last reviewed:</span> December 2026. Opening hours, entry
          fees, hotel rates, wildlife safari availability, and road conditions are subject to change.
          Verify details with the relevant authority or property before travel.
        </p>

        {/* Source list */}
        <ul className="space-y-2 pl-0">
          {sources.map((source, i) => (
            <li key={i} className="flex items-start gap-2 list-none">
              <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#9A7A58] shrink-0" />
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] sm:text-[13px] md:text-[14px] text-[#9A7A58] hover:text-[#7C5C38] hover:underline transition-colors duration-150 leading-relaxed"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
