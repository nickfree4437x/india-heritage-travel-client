import Link from "next/link";
import Image from "next/image";

const tocItems = [
  { href: "#ajanta-vs-ellora", label: "Ajanta vs Ellora: Which Is Which" },
  { href: "#ajanta-history", label: "Ajanta Caves: History in Brief" },
  { href: "#ajanta-must-see", label: "Ajanta's Must See Caves" },
  { href: "#ellora-caves", label: "Ellora Caves: Three Faiths on One Cliff" },
  { href: "#kailasa-temple", label: "Kailasa Temple (Cave 16)" },
  { href: "#tickets-timings", label: "Tickets, Timings and Closed Days" },
  { href: "#how-to-get-there", label: "How to Get to Ajanta and Ellora" },
  { href: "#two-day-itinerary", label: "A 2 Day Itinerary (and the One Day Option)" },
  { href: "#best-time", label: "Best Time to Visit" },
  { href: "#visitor-tips", label: "Visitor Tips: Accessibility & Photography" },
  { href: "#nearby-attractions", label: "Nearby Attractions" },
  { href: "#where-to-stay-eat", label: "Where to Stay and Eat" },
  { href: "#heritage-specialist", label: "Plan It with a Heritage Specialist" },
  { href: "#faq", label: "Frequently Asked Questions" },
  { href: "#sources", label: "Sources and Last Reviewed" },
];

export default function IntroSection() {
  return (
    <section className="w-full bg-white pb-4 sm:pb-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Answer-First Intro */}
        <div className="space-y-4 text-gray-700 text-left">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            Ajanta and Ellora Caves are two {" "}
            <Link
              href="https://indiaheritagetravel.com/blog/unesco-world-heritage-sites-in-india"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              India&apos;s UNESCO World Heritage Sites
            </Link>{" "}
            in Maharashtra ,around 100 km away from each other, which contain some of the best rock cut art in India.
             Ajanta Caves, belonging to the Buddhist community and dating back to between 2nd century BCE
              and 5th to 6th century CE 
            
             (
            <Link
              href="https://whc.unesco.org/en/list/242/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              UNESCO&apos;s Ajanta Caves listing
            </Link>
            ), are famous for their painted murals. The Ellora Caves consist of 34 Buddhist,
            Hindu and Jain caves which end in the monolithic Kailasa Temple
             (
            <Link
              href="https://whc.unesco.org/en/list/243/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              UNESCO&apos;s Ellora Caves listing
            </Link>
            ). This article gives details on what to visit, ticket charges, closed days,
             transport from Chhatrapati Sambhajinagar (Aurangabad) and a two day plan.
          </p>
        </div>

        {/* At a Glance Box */}
        <div className="mt-6 rounded-md border border-[#e3dbd0] bg-[#faf8f5] p-5 sm:p-6">
          <h2 className="text-[16px] sm:text-[20px] font-semibold text-[#2c2c2c] mb-2 md:mb-3">
            Ajanta &amp; Ellora at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-[12px] sm:text-[13px] md:text-[14px] font-light text-gray-700">
            <div>
              <p className="font-semibold text-[#2c2c2c]">Distances from Base</p>
              <p className="font-light mt-0.5">
                Ellora: ~30 km (45 to 60 min) northwest of Chhatrapati Sambhajinagar.
                Ajanta: ~100 to 105 km (2 to 3 hrs) northeast.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#2c2c2c]">ASI Entry Fees</p>
              <p className="font-light mt-0.5">
                ₹600 foreign visitors; ₹40 Indian, SAARC &amp; BIMSTEC; under 15
                free (online discounts reported; confirm with ASI).
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#2c2c2c]">Weekly Closed Days</p>
              <p className="font-light mt-0.5">
                Ajanta is closed on <strong>Mondays</strong>. Ellora is closed
                on <strong>Tuesdays</strong>.
              </p>
            </div>
            <div>
              <p className="font-semibold text-[#2c2c2c]">Time Needed</p>
              <p className="font-light mt-0.5">
                3–4 hours at each site plus road travel.{" "}
                <strong>2 days</strong> is the comfortable itinerary.
              </p>
            </div>
          </div>
          <p className="mt-4 pt-3 border-t border-[#e3dbd0] text-[12.5px] sm:text-[14px] text-gray-600 font-light">
            Visitor context: Foreign visits to Ajanta rose from 7,214 in
            2022 to 23 to 13,372 in 2024 to 25, according to ASI figures reported by{" "}
            <Link
              href="https://www.lokmattimes.com/aurangabad/domestic-tourist-giving-miss-to-unesco-heritage-marvel-ajanta-caves"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              Lokmat Times
            </Link>
            .
          </p>
        </div>

        {/* Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="mt-6 rounded-md border border-gray-200 bg-white p-5 sm:p-6"
        >
          <p className="text-[15px] sm:text-[16px] font-semibold text-[#2c2c2c] mb-2 md:mb-3">
            In This Guide
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 list-decimal list-inside">
            {tocItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[12px] font-light sm:text-[14px] text-[#9A7A58] hover:text-[#7C5C38] hover:underline transition-colors duration-150 leading-snug"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Image */}
        <figure className="mt-6">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783593610/Ajanta__63_krdk25.jpg"
              alt="Rock-cut Buddhist cave facade and pillared gallery at Ajanta Caves, Maharashtra"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Carved basalt colonnade at the Ajanta Caves (archive photograph via
            Wikipedia Commons).
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
