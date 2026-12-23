
import Image from "next/image";

export default function JaipurSection() {
  return (
    <div
      id="jaipur"
      className="w-full max-w-5xl mx-auto scroll-mt-20 md:scroll-mt-24"
    >

      {/* Heading */}
      <h2 className="text-[16px] sm:text-[20px] md:text-[20px] lg:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-2 sm:mb-3">
        Jaipur – The Pink City & Royal Heritage
      </h2>

      {/* Description */}
      <p className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed font-[300] text-[12px] sm:text-[13px] md:text-[14px] text-justify">
        Discover Jaipur, the Pink City and one of Rajasthan's most iconic heritage destinations. Explore magnificent forts and palaces, vibrant markets, local cuisine, cultural traditions, and the architectural legacy of this historic city.
      </p>

      {/* Image */}
      <div className="w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779528205/jaipur_zt77vw.jpg"
          alt="Amber Fort and royal architecture in Jaipur, Rajasthan"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 1024px"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>

    </div>
  );
}
