import Link from "next/link";

const highlights = [
  "Private air conditioned car and driver linking Chhatrapati Sambhajinagar, Ellora, Daulatabad, and Ajanta without rushing",
  "Licensed local guides matched to your pace and language to interpret Ajanta's murals and Ellora's architecture",
  "Carefully paced two  day scheduling designed around Monday/Tuesday cave closure days",
  "Curated accommodation in Chhatrapati Sambhajinagar and tailored options including women only heritage tours",
];

export default function WhyChooseSection() {
  return (
    <section id="heritage-specialist" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-md border border-[#e3dbd0] bg-[#faf8f5] p-6 sm:p-8">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
            Plan It with a Heritage Specialist
          </h2>

          <p className="text-[11.5px] sm:text-[13px] md:text-[14.5px] text-gray-700 leading-relaxed font-light mb-5">
            We design private Maharashtra heritage itineraries for international
            and domestic travellers whether you want a focused two day
            Ajanta Ellora circuit or{" "}
            <Link
              href="https://indiaheritagetravel.com/blog/women-only-heritage-tours-india"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              women only heritage tours
            </Link>{" "}
            with vetted stays and local support.
          </p>

          <ul className="space-y-2.5 mb-6">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 leading-relaxed font-light"
              >
                <span
                  className="text-[#8B6F47] text-[15px] font-light leading-none mt-1"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="https://indiaheritagetravel.com/customize-your-journey"
              className="inline-flex items-center justify-center rounded-md bg-[#AF956C] px-5 py-2.5 text-[12px] md:text-[13px] font-light text-white transition-colors duration-300 hover:bg-[#9d8157]"
            >
              Design a Custom Heritage Journey
            </Link>
            <Link
              href="https://indiaheritagetravel.com/contact"
              className="inline-flex items-center justify-center rounded-md border border-[#AF956C] bg-white px-5 py-2.5 text-[12px] md:text-[13px] font-light text-[#7C5C38] transition-colors duration-300 hover:bg-[#f3ede4]"
            >
              Speak to a Travel Specialist
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
