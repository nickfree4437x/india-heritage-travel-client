"use client";

import Image from "next/image";

export default function FoodSection() {
  return (
    <section id="what-to-eat" className="w-full bg-white py-2 md:py-5" style={{ scrollMarginTop: "80px" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-1">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            What to Eat
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl">
          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-2">
            Alwar is famous for its alwar ka mawa, a milk based dessert that has become the city's signature gift. Alongside it, you'll find classic Rajasthani dishes dal baati churma, gatte ki sabzi, bajra roti with garlic chutney, and kadhi.
          </p>

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify mb-2 md:mb-3">
            Because of its proximity to Delhi, northern Indian cuisine is equally prominent here. Heritage hotels often serve royal family recipes, and nearly all can accommodate vegetarian meals.
          </p>
        </div>

        {/* Image */}
        <div className="">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
                src="https://res.cloudinary.com/dja5yspwr/image/upload/v1791789892/images_3_gq9aba.jpg"
                alt="Traditional Alwar ka mawa milk sweet and Rajasthani heritage cuisine served in Alwar"
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                quality={80}
                className="object-cover object-center"
              />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via encrypted tbn0.gstatic.com
          </p>
        </div>
      </div>
    </section>
  );
}