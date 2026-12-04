"use client";

import Image from "next/image";

export default function ArchitectureSection() {
  return (
    <section className="w-full bg-white py-2 sm:py-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="mb-2 md:mb-4">

          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide">
            Ellora Architecture: From Chaityas to the Kailasa Temple
          </h2>
        </div>

        {/* Image */}

        <div className="mb-2 md:mb-4">
          <div className="relative h-[280px] md:h-[420px] lg:h-[560px] overflow-hidden rounded-sm">

            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783596104/16_Ajanta_Caves_overview_vuouh8.jpg"
              alt="Ellora Cave 10 Vishvakarma Chaitya interior with teaching Buddha and carved vaulted ceiling"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <p className="mt-1 md:mt-2 text-[11px] sm:text-[12px] text-gray-600 font-light leading-relaxed">
            Image via wikipedia
          </p>
        </div>

        {/* Intro Content */}

        <div className="max-w-6xl mb-6 md:mb-6">

          <p className="text-gray-700 leading-relaxed text-[12px] sm:text-[13px] md:text-[14.5px] font-light text-justify">
            Ellora's Buddhist Caves feature intricate multi level viharas and Cave 10, the Vishvakarma Chaitya Hall. 
            Cave 10 has an impressive vaulted nave, stone railings, and a Buddha in teaching posture above the stupa.
             The light
             
              from the window in the facade highlights the Buddha, producing one of the most photographed images
              at Ellora. Cave 5 stands out because of its unusually large and well arranged interior, with stone benches 
              running the length of the hall.
          </p>

        </div>

      </div>
    </section>
  );
}