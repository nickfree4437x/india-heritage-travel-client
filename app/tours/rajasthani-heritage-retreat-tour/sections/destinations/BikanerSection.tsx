
import Image from "next/image";

export default function BikanerSection() {
  return (
    <div
      id="bikaner"
      className="w-full max-w-5xl mx-auto scroll-mt-20 md:scroll-mt-24"
    >

      {/* Heading */}
      <h2 className="text-[16px] sm:text-[20px] md:text-[20px] lg:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-2 sm:mb-3">
        Bikaner – Desert Heritage & Camel Culture
      </h2>

      {/* Description */}
      <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed font-[300] text-[12px] sm:text-[13px] md:text-[14px] text-justify">
        Discover Bikaner's rich desert heritage, historic forts, grand palaces, and distinctive camel culture. Explore this fascinating city in Rajasthan's Thar Desert and experience its unique history, architecture, and traditions.
      </p>

      {/* Image */}
      <div className="w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779528101/bikaner_o7gsic.jpg"
          alt="Desert heritage and traditional camel culture in Bikaner, Rajasthan"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 1024px"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>

    </div>
  );
}
