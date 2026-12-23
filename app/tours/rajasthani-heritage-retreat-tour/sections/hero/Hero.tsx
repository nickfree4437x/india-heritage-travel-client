
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[93vh] w-full overflow-hidden">

      {/* Background Image */}
      <Image
        src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779527998/heritage_b4eaqj.jpg"
        alt="Rajasthan royal heritage featuring historic forts and palaces"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105 animate-[zoomSlow_20s_ease-in-out_infinite]"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 text-white h-full">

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
          Rajasthani Heritage
          <br />
          Tour Package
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
          Explore Rajasthan's royal heritage, magnificent forts, historic palaces, and vibrant cities on 
          an unforgettable journey through India's royal land.
        </p>

      </div>

    </section>
  );
}
