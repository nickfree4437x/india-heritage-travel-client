
"use client";

export default function IntroSection() {
  return (
    <section className="w-full bg-white py-2 md:py-4 scroll-mt-20" id="why-choose-us">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="
            text-[16px] sm:text-[20px] md:text-[22px]
            font-semibold
            text-[#2c2c2c]
            tracking-wide
            mb-1
          "
        >
          Why Choose India Heritage Travel
        </h2>

        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            India Heritage Travel creates personalised heritage tours in India
            that go beyond standard holiday packages. We design tailor-made
            itineraries with private chauffeur-driven travel, realistic journey
            times, carefully selected stays and knowledgeable local experts.
            From Harappan heritage and ancient spice routes to Indo-Roman trade,
            coastal temples and regional food traditions, each journey is shaped
            around your interests. Our planning and concierge support help
            couples, families and culture-focused travellers explore India's
            history with comfort and confidence.{" "}
            <a
              href="https://indiaheritagetravel.com/blog/indian-traveller-guide"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              Explore our India heritage travel guides
            </a>{" "}
            for more inspiration.
          </p>
        </div>
      </div>
    </section>
  );
}
