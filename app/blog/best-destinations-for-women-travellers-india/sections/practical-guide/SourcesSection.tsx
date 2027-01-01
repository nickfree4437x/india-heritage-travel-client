
"use client";

export default function SourcesSection() {
  return (
    <section className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2">
          Sources and Last Reviewed
        </h2>

        {/* Review Information */}
        <p className="text-gray-600 text-[12px] sm:text-[13px] md:text-[14px] font-light leading-relaxed mb-4">
          Last reviewed: 1 January 2027. Destination information,
          tourism facilities and travel arrangements may change over
          time. Travel conditions can also vary between locations and
          seasons. Before planning your trip, check official tourism
          websites for updated information about attractions,
          accommodation, transport, local facilities and travel
          guidelines.
        </p>

        {/* Sources */}
        <ul className="list-disc pl-5 space-y-2 text-[12px] sm:text-[13px] md:text-[14px] text-gray-600 font-light leading-relaxed">

          <li>
            <a
              href="https://www.incredibleindia.gov.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Incredible India – Ministry of Tourism, Government of India
            </a>
          </li>

          <li>
            <a
              href="https://www.tourism.rajasthan.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Rajasthan Tourism – Government of Rajasthan
            </a>
          </li>

          <li>
            <a
              href="https://www.keralatourism.gov.in/en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Kerala Tourism – Government of Kerala
            </a>
          </li>

          <li>
            <a
              href="https://www.uttarakhandtourism.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Uttarakhand Tourism – Government of Uttarakhand
            </a>
          </li>

          <li>
            <a
              href="https://himachaltourism.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Himachal Tourism – Government of Himachal Pradesh
            </a>
          </li>

          <li>
            <a
              href="https://goa-tourism.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Goa Tourism – Government of Goa
            </a>
          </li>

          <li>
            <a
              href="https://assamtourism.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Assam Tourism – Government of Assam
            </a>
          </li>

          <li>
            <a
              href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2202216&lang=2&reg=48"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Press Information Bureau – Ministry of Tourism: Safety of Women at Tourist Destinations
            </a>
          </li>

          <li>
            <a
              href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2223765&lang=2&reg=48"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A755B] hover:text-[#5f452b] hover:underline transition-colors"
            >
              Press Information Bureau – Ministry of Tourism: 24×7 Multilingual Tourist Helpline
            </a>
          </li>

        </ul>
      </div>
    </section>
  );
}
