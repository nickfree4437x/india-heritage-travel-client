import Link from "next/link";

const sources = [
  {
    label: "UNESCO World Heritage Centre  Ajanta Caves (Ref. 242)",
    url: "https://whc.unesco.org/en/list/242/",
  },
  {
    label: "UNESCO World Heritage Centre  Ellora Caves (Ref. 243)",
    url: "https://whc.unesco.org/en/list/243/",
  },
  {
    label:
      "Incredible India (Ministry of Tourism)  Ajanta Caves, Chhatrapati Sambhaji Nagar",
    url: "https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ajanta-caves",
  },
  {
    label:
      "Incredible India (Ministry of Tourism)  Ellora Caves, Chhatrapati Sambhaji Nagar",
    url: "https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves",
  },
  {
    label: "Archaeological Survey of India (Must See)  Ajanta Caves",
    url: "https://asi.nic.in/pages/WorldHeritageAjantaCaves",
  },
  {
    label: "Indian Culture Portal (Government of India)  Kailasa Temple, Ellora",
    url: "https://indianculture.gov.in/stories/kailasa-majestic-temple-ellora",
  },
  {
    label: "Encyclopaedia Britannica  Ellora Caves",
    url: "https://www.britannica.com/EBchecked/topic/185156/Ellora-Caves",
  },
  {
    label:
      "India TV News (26 Oct 2025)  Aurangabad railway station renamed Chhatrapati Sambhajinagar (CPSN)",
    url: "https://www.indiatvnews.com/maharashtra/aurangabad-railway-station-renamed-as-chhatrapati-sambhajinagar-station-latest-updates-2025-10-26-1014413",
  },
  {
    label:
      "Lokmat Times (22 Dec 2025) Chhatrapati Sambhajinagar airport rename approval",
    url: "https://www.lokmattimes.com/aurangabad/airport-to-be-named-chhatrapati-sambhajinagar-airport/amp",
  },
  {
    label:
      "Lokmat Times (24 Sep 2025, citing ASI data)  Ajanta Caves domestic and foreign visitor figures",
    url: "https://www.lokmattimes.com/aurangabad/domestic-tourist-giving-miss-to-unesco-heritage-marvel-ajanta-caves",
  },
];

export default function SourcesSection() {
  return (
    <section id="sources" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
            Sources and Last Reviewed
          </h2>

          <p className="text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 font-light mb-5">
            <strong>Last reviewed:</strong>{" "}
            <time dateTime="2026-12-03">26 December 2026</time>.  Ticket prices, shuttle services, restrictions on camera use,
             and operating hours during national holidays are all subject to change at the discretion of 
             Archaeological Survey of India (ASI)
              Aurangabad Circle.
          </p>

          <ul className="space-y-1.5 text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 font-light list-disc list-inside">
            {sources.map((source) => (
              <li key={source.url}>
                <Link
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-[#7C5C38]"
                >
                  {source.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
