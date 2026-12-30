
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
          Why Pick India Heritage Travel
        </h2>

        <div className="space-y-4 text-gray-700">
          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            India Heritage Travel makes custom history trips in India. These are not your holiday 
            packages. We build trips for you. You get a car with a driver, real travel times, 
            hand-picked places to stay and local experts who know their stuff. Maybe you are into 
            Harappan history or old spice roads. Maybe Roman trade, temples by the sea or local food 
            ways. Each trip is built around what you like. Our planning and support team helps couples, 
            families and travellers who care about culture see Indias past with ease and confidence.
            {" "}
            <a
              href="https://indiaheritagetravel.com/blog/indian-traveller-guide"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              Check out our India heritage travel guides
            </a>{" "}
            for ideas.
          </p>
        </div>
      </div>
    </section>
  );
}
