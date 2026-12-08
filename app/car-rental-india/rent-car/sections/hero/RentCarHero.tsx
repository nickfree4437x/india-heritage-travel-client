"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      {/* Background Image with Zoom Animation */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779607390/hero-car_mp5ajm.jpg"
          alt="Luxury car rental service in India with chauffeur driven vehicles"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 Image via-black/25 to-black/55" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white h-full">
        <h1 className="
          max-w-[700px]
          text-3xl md:text-4xl
          font-[600]
          leading-[1.1]
          tracking-[0.04em]
          mb-4
          opacity-0 translate-y-10
          animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
        ">
          Car Rental in India with Driver - Explore India Your Way
        </h1>
        
        <p className="
          text-white
          text-[12px] sm:text-[13px] md:text-[14.5px]
          font-light
          leading-relaxed
          mb-6
        ">
          Book a private car rental with driver in India for Rajasthan tours, Golden Triangle trips, and sightseeing.
        </p>
      </div>
    </section>
  );
}