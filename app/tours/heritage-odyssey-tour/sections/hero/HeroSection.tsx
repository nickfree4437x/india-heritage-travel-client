"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[93vh] w-full overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779538299/banner_teujgc.jpg"
          alt="Heritage landmarks and historic monuments across India"
          fill
          priority
          className="object-cover object-center will-change-transform"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white h-full">

        <h1
        className="
          w-full
          max-w-none
          px-2 sm:px-4
          text-3xl md:text-4xl
          font-[600]
          leading-[1.15]
          tracking-[0.01em] sm:tracking-[0.03em] md:tracking-[0.04em]
          mb-4
          text-center
          opacity-0 translate-y-10
          animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
        "
      >
        <span className="block whitespace-nowrap">
          Heritage Odyssey Tour
        </span>

        <span className="block whitespace-nowrap">
          India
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
        Discover India’s rich heritage, historic landmarks, vibrant cultures,
        and timeless traditions on an unforgettable journey from North to South India.
      </p>

      </div>

    </section>
  );
}