
import Link from "next/link";

const guideLinks = [
  {
    number: "1.",
    title: "Best Destinations for Women Travellers in India",
    href: "#best-destinations",
  },
  {
    number: "2.",
    title: "What Makes a Destination Great for Women Travellers",
    href: "#what-makes-a-destination-great",
  },
  {
    number: "3.",
    title: "Rajasthan: Jaipur, Udaipur and the Heritage Circuit",
    href: "#rajasthan",
  },
  {
    number: "4.",
    title: "Kerala: Backwaters, Hill Stations and the South",
    href: "#kerala",
  },
  {
    number: "5.",
    title: "Rishikesh: The Spiritual Heart of the Himalayas",
    href: "#rishikesh",
  },
  {
    number: "6.",
    title: "Goa: Beaches, Ease and Effortless Solo Travel",
    href: "#goa",
  },
  {
    number: "7.",
    title: "Himachal Pradesh and the Himalayan Hill Stations",
    href: "#hill-stations",
  },
  {
    number: "8.",
    title: "Delhi and the Golden Triangle for First-Timers",
    href: "#golden-triangle",
  },
  {
    number: "9.",
    title: "Hidden Gems: Pondicherry, Nainital and the Northeast",
    href: "#hidden-gems",
  },
  {
    number: "10.",
    title: "Luxury Travel Tips for Women",
    href: "#travel-tips",
  },
  {
    number: "11.",
    title: "Suggested Itinerary: A 5-Day Women's Heritage Circuit",
    href: "#suggested-itinerary",
  },
  {
    number: "13.",
    title: "Frequently Asked Questions",
    href: "#faqs",
  },
];

export default function GuideOverviewSection() {
  return (
    <section className="w-full bg-white py-4 md:py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* At a Glance */}
        <div className="rounded-lg border border-[#dedbd5] bg-[#faf8f5] p-5 sm:p-6">
          <h2 className="text-[16px] sm:text-[19px] font-semibold text-[#2c2c2c] mb-5">
            Women Travelling in India: At A Glance.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Destinations To Explore
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Rajasthan, Kerala, Goa, Rishikesh, Himachal Pradesh, Delhi, Agra and some destinations in North East India.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Travel Experiences
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Heritage sightseeing, cultural walks, beaches, wellness, mountains and local experiences.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Planning Priorities
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Reliable transport, good accommodation, local guides and well planned routes.
              </p>
            </div>

            <div>
              <h3 className="text-[13px] sm:text-[14px] font-semibold text-[#2c2c2c] mb-1">
                Suggested Trip
              </h3>
              <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
                Five day Rajasthan Heritage Circuit including Jaipur, Udaipur and a stay in the country.
              </p>
            </div>

          </div>

          <div className="border-t border-[#dedbd5] mt-5 pt-4">
            <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed font-light">
              <strong className="font-medium text-[#2c2c2c]">
                Note for your trip
              </strong>{" "}
               All travellers have different preferences and comfort levels. Do some research on the 
               places you wish to visit, check the conditions, find suitable accommodation and transport. 
               No place can be 100% risk free.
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

                  <span className="text-[12px] font-light sm:text-[14px] text-[#9A7A58] group-hover:text-[#7C5C38] group-hover:underline transition-colors duration-150 leading-snug">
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
