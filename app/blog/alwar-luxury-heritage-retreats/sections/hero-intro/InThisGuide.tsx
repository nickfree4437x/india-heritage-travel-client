
const tocItems = [
  { number: 1, label: "Alwar at a Glance", id: "alwar-at-a-glance" },
  { number: 2, label: "Why Alwar Belongs on Your Rajasthan Itinerary", id: "why-alwar" },
  { number: 3, label: "A Short History of Alwar's Royal Heritage", id: "history" },
  { number: 4, label: "Forgotten Palaces & Landmarks", id: "attractions" },
  { number: 5, label: "Palace and Fort Architecture: What to Look For", id: "architecture" },
  { number: 6, label: "Cultural Significance", id: "cultural-significance" },
  { number: 7, label: "Alwar Luxury Heritage Hotels: Where to Stay", id: "heritage-hotels" },
  { number: 8, label: "Sariska and the Aravalli Wild Side", id: "sariska" },
  { number: 9, label: "Hidden Gems", id: "hidden-gems" },
  { number: 10, label: "What to Eat", id: "what-to-eat" },
  { number: 11, label: "Nearby Attractions", id: "nearby-attractions" },
  { number: 12, label: "Practical Travel Guide", id: "practical-guide" },
  { number: 13, label: "Suggested Itineraries", id: "itineraries" },
  { number: 14, label: "Why Choose India Heritage Travel", id: "why-choose" },
  { number: 15, label: "Frequently Asked Questions", id: "faq" },
  { number: 16, label: "Sources and Last Reviewed", id: "sources" },
];

export function InThisGuideCard() {
  return (
    <nav
      aria-label="In this guide"
      className="border border-gray-200 rounded-lg p-4 sm:p-5 md:p-6 mb-4 md:mb-6"
    >
      <h2 className="text-[15px] sm:text-[17px] md:text-[18px] font-semibold text-[#2c2c2c] tracking-wide mb-3 md:mb-4">
        In This Guide
      </h2>

      <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-1.5 list-none p-0 m-0">
        {tocItems.map((item) => (
          <li key={item.id} className="flex items-baseline gap-1.5">
            <span className="text-[12px] sm:text-[13px] text-[#2c2c2c] font-normal shrink-0 min-w-[18px]">
              {item.number}.
            </span>

            <a
              href={`#${item.id}`}
              className="text-[12px] font-light sm:text-[14px] text-[#9A7A58] hover:text-[#7C5C38] hover:underline transition-colors duration-150 leading-snug"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function InThisGuide() {
  return (
    <section className="w-full bg-white py-3 md:py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <InThisGuideCard />
      </div>
    </section>
  );
}
