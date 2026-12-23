
"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-[93vh] min-h-[450px] w-full overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779529935/hero_vfhtr5.jpg"
          alt="Varanasi Ganga Aarti during a North India discovery tour"
          fill
          priority
          className="object-cover object-center will-change-transform"
          sizes="100vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">

        {/* Main Heading */}
        <h1
          className="
            w-full
            max-w-[90%] sm:max-w-[600px] md:max-w-[700px]
            text-3xl md:text-4xl
            font-[600]
            leading-[1.15]
            tracking-[0.02em] sm:tracking-[0.03em] md:tracking-[0.04em]
            mb-4
            text-center
            opacity-0 translate-y-10
            animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
          "
        >
          <span className="block">North India Discovery</span>
          <span className="block">Tour Package</span>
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
          Explore North India's rich heritage, royal palaces, historic landmarks and vibrant 
          culture while discovering its iconic cities and timeless traditions.
        </p>

      </div>

    </section>
  );
}
