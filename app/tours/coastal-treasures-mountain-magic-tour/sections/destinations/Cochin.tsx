
"use client";

import Image from "next/image";

export default function Cochin() {
  return (
    <div
      id="cochin"
      className="w-full max-w-5xl mx-auto scroll-mt-24 md:scroll-mt-28"
    >
      {/* Section Heading */}
      <h3
        className="
          text-[16px] sm:text-[20px] md:text-[22px]
          tracking-wide
          text-[#2c2c2c]
          font-semibold
          mb-4 sm:mb-3
        "
      >
        Cochin – Historic Heritage & Coastal Culture of Kerala
      </h3>

      {/* Description */}
      <div
        className="
          text-gray-700
          text-[12px] sm:text-[13px] md:text-[14px]
          font-[300]
          leading-relaxed
          text-justify
          space-y-3 sm:space-y-4
          mb-4 sm:mb-5 md:mb-6
        "
      >
        <p>
          Cochin, also known as Kochi, is popularly called the Queen of the
          Arabian Sea. It is a bustling commercial hub with a rich history
          of spice trading and has been an important centre of the global
          spice trade for centuries. Today, Kochi is a vibrant cosmopolitan
          city and one of Kerala's major financial, commercial, and
          industrial centres. The city is also home to the Kochi Water
          Metro, an integrated urban water transport system that operates
          electric-hybrid boats and connects mainland areas with nearby
          islands.
        </p>

        <p>
          As you travel to{" "}
          <span className="font-medium">Fort Kochi</span>, you'll feel
          transported to another era. The area reflects centuries of
          history and cultural influences. Kochi is home to beautiful
          monuments and diverse linguistic and ethnic communities, shaped
          by Arab, Dutch, Portuguese, Chinese, and British connections.
        </p>
      </div>

      {/* Image */}
      <div
        className="
          w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0
        "
      >
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529289/cochin_yxbp74.jpg"
          alt="Historic Fort Kochi waterfront in Kerala"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 960px"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>
    </div>
  );
}
