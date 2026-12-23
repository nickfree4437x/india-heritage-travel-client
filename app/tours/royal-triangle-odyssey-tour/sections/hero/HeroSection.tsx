"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-[93vh] w-full overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534877/trail-tour_ypzior.png"
          alt="Historic landmarks and cultural heritage across Delhi, Mandawa, Jaipur, Agra and Varanasi"
          fill
          priority
          className="object-cover object-center will-change-transform"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white h-full">

        {/* Heading */}
        <h1
          className="
            w-full
            max-w-[90%]
            sm:max-w-[600px]
            md:max-w-[700px]

            px-2 sm:px-4
            text-3xl
            md:text-4xl

            font-[600]
            leading-[1.15]

            tracking-[0.02em]
            sm:tracking-[0.03em]
            md:tracking-[0.04em]

            mb-4
            text-center

            opacity-0
            translate-y-10
            animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
          "
        >
          <span className="block">
            Royal Triangle Odyssey
          </span>
          <span className="block">
            Tour India
          </span>
        </h1>
        <p
          className="
            max-w-2xl
            text-[12px]
            sm:text-[13px]
            md:text-[13.5px]
            font-light
            text-white/95
            leading-relaxed
            mb-6
            [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]
          "
          >   
          Discover India's royal heritage, historic cities, magnificent forts and cultural treasures on the 
          Royal Triangle Odyssey, an unforgettable journey through India's timeless heritage.
        </p>

      </div>

    </section>
  );
}