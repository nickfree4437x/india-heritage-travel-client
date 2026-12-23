"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-[93vh] w-full overflow-hidden">
      {/* Background Image with Zoom */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779547846/kumbh_arulyq.jpg"
          alt="Kumbh Mela festival in Prayagraj, India"
          fill
          priority
          className="object-cover object-center will-change-transform"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 Image via-black/25 to-black/50" />

      {/* Content */}
      <div
        className="
          relative z-10
          flex flex-col items-center justify-center
          text-center
          px-6
          text-white
          h-full
        "
      >
        <h1
          className="
            max-w-[700px]
            text-3xl md:text-4xl
            font-[600]
            leading-[1.1]
            tracking-[0.04em]
            mb-4
            opacity-0 translate-y-10
            animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
          "
        >
          Kumbh Mela Tour India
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
          Explore India's Kumbh Mela in Prayagraj with a cultural journey through 
          sacred traditions, spiritual gatherings, and local experiences.
        </p>
      </div>
    </section>
  );
}