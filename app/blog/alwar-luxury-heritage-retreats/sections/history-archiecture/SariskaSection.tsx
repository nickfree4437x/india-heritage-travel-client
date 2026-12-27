"use client";

import Image from "next/image";
import Link from "next/link";

export default function SariskaSection() {
  return (
    <section id="sariska" className="w-full bg-white py-4 md:py-3" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Sariska and the Aravalli Wild Side
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            What sets Alwar apart from Rajasthan&apos;s busier heritage cities is its wildlife. According
            to the{" "}
            <a
              href="https://ntca.gov.in/assets/uploads/briefnote/sariska.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Sariska Tiger Reserve profile (NTCA)
            </a>
            , the reserve spans 1,203.34 sq km in the Aravalli hills (881.11 sq km core and 322.23 sq
            km buffer). Declared a tiger reserve in 1978 and a national park in 1982, Sariska lost its
            tigers by early 2005 before pioneering aerial translocations from Ranthambhore in 2008 - marking{" "}
            <a
              href="https://newsonair.gov.in/union-minister-bhupender-yadav-congratulates-on-completion-of-18-years-of-tiger-reintroduction-in-sariska-tiger-reserve/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              18 years of tiger reintroduction
            </a>{" "}
            in June 2026, when the Union Environment Minister cited 53 tigers in the reserve (a July
            2026{" "}
            <a
              href="https://theprint.in/india/rajasthans-tiger-population-rises-to-149-ranthambore-houses-nearly-50-pc-of-them/2999019/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Rajasthan tiger count 2026
            </a>{" "}
            PTI report citing the Chief Wildlife Warden placed Sariska at 56 tigers).
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Dry season months between March and May offer stronger wildlife visibility around waterholes,
            while winter days are crisp and pleasant. Even without a tiger sighting, safaris reveal sambar,
            nilgai, leopard, and rich birdlife alongside the forest spring and temple at Pandu Pol. Dawn
            and dusk jeep or canter safaris enter via designated gates such as Sariska and Tehla. Note
            that core zones close during the monsoon (in 2025, core zones were shut from July through
            September and reopened on 1 October, while outer ranges remained open); check the Rajasthan
            Forest Department booking portal for current slots and fees. For travellers pairing Sariska
            with western Rajasthan&apos;s wilds, explore our{" "}
            <Link
              href="https://indiaheritagetravel.com/blog/jawai-travel-guide-leopard-country-rajasthan"
              className="text-[#9A7A58] hover:text-[#7C5C38] underline underline-offset-2 transition-colors"
            >
              Jawai leopard country travel guide
            </Link>
            .
          </p>

        </div>

        {/* Image */}
        <div className="mb-0">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1791789412/images_2_dvo5or.jpg"
              alt="Bengal tiger in Sariska Tiger Reserve amid the Aravalli hills near Alwar, Rajasthan"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via assets.cntraveller.in
          </p>
        </div>
      </div>
    </section>
  );
}
