
import Link from "next/link";

const guideLinks = [
  {
    number: "1.",
    title: "How Maritime Trade Connected Ancient India",
    href: "#maritime-trade",
  },
  {
    number: "2.",
    title: "Architecture and Cultural Significance",
    href: "#port-architecture",
  },
  {
    number: "3.",
    title: "Hidden Gems of Ancient Indian Port Cities",
    href: "#hidden-gems",
  },
  {
    number: "4.",
    title: "Best Experiences for Heritage Travellers",
    href: "#heritage-experiences",
  },
  {
    number: "5.",
    title: "Suggested Two-Day Heritage Itinerary",
    href: "#suggested-itinerary",
  },
  {
    number: "6.",
    title: "Practical Travel Guide",
    href: "#practical-travel-guide",
  },
  {
    number: "7.",
    title: "Why Choose India Heritage Travel",
    href: "#why-choose-us",
  },
  {
    number: "8.",
    title: "Frequently Asked Questions",
    href: "#faqs",
  },
  {
    number: "9.",
    title: "Sources and Last Reviewed",
    href: "#sources",
  },
];

export default function GuideOverviewSection() {
  return (
    <section className="w-full bg-white py-4 md:py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* At a Glance */}
        <div className="rounded-lg border border-[#dedbd5] bg-[#faf8f5] p-5 sm:p-6">
          <h2 className="text-[16px] sm:text-[19px] font-semibold text-[#2c2c2c] mb-5">
            Ancient Indian Port Cities at a Glance
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Important Port Sites
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Lothal, Muziris, Arikamedu, Kaveripattinam and Tamralipta.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Coastal Regions
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Gujarat, Kerala, Tamil Nadu and Bengal.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Historic Trade Goods
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Pepper, spices, cotton textiles, beads, gemstones and aromatics.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Historical Connections
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Maritime links with Arabia, East Africa, the Mediterranean and Southeast Asia.
              </p>
            </div>
          </div>

          <div className="border-t border-[#dedbd5] mt-5 pt-4">
            <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
              <strong className="font-medium text-[#2c2c2c]">
                Travel context:
              </strong>{" "}
              These heritage sites are spread across different coastal regions
              of India. Plan separate regional visits rather than treating
              them as one connected short-distance route.
            </p>
          </div>
        </div>

        {/* In This Guide */}
        <div className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-[16px] sm:text-[19px] font-semibold text-[#2c2c2c] mb-2">
            In This Guide
          </h2>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
            {guideLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-start gap-2 text-[12px] sm:text-[13px] text-[#8b7960] hover:text-[#9a6b35] transition-colors"
                >
                  <span className="font-medium text-[#2c2c2c] shrink-0">
                    {item.number}
                  </span>

                  <span className="text-[12px] font-light sm:text-[14px] text-[#9A7A58] hover:text-[#7C5C38] hover:underline transition-colors duration-150 leading-snug">
                    {item.title}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}
