"use client";

import Image from "next/image";

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function Hero() {
  // ==========================================================================
  // MAIN RENDER
  // ==========================================================================

  return (
    <section className="relative h-[93vh] w-full overflow-hidden">
      {/* ====================================================================
          BACKGROUND IMAGE WITH ZOOM ANIMATION
      ==================================================================== */}
      <div className="absolute inset-0 scale-[1.08] animate-[zoomHero_20s_ease-out_forwards]">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779523009/golden-triangle_izyhwq.jpg"
          alt="Golden Triangle of India featuring historic architecture and heritage landmarks"
          fill
          priority
          className="object-cover object-center will-change-transform"
        />
      </div>

      {/* ====================================================================
          GRADIENT OVERLAY
      ==================================================================== */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />

      {/* ====================================================================
          CONTENT SECTION WITH FADE UP ANIMATION
      ==================================================================== */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
        <h1
          className="
            max-w-[90%] sm:max-w-[650px] md:max-w-[700px]
            text-3xl md:text-4xl
            font-[600]
            leading-[1.15]
            tracking-[0.02em] sm:tracking-[0.03em] md:tracking-[0.04em]
            mb-4
            opacity-0 translate-y-10
            animate-[fadeUp_1.2s_ease-out_0.3s_forwards]
          "
        >
          Golden Triangle Tour
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
           India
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
          Discover India's iconic Golden Triangle through the historic landmarks, royal heritage, 
          vibrant culture, and timeless charm of Delhi, Agra, and Jaipur.
        </p>
      </div>
    </section>
  );
}