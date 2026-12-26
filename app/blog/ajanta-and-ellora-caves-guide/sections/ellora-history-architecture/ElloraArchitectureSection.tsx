import Image from "next/image";

export default function ArchitectureSection() {
  return (
    <section id="ellora-architecture" className="w-full bg-white pt-5 pb-7 sm:pt-6 sm:pb-10 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="text-[22px] sm:text-[26px] md:text-[28px] font-bold text-[#2c2c2c] tracking-wide mb-5">
          Ellora Architecture: From Chaityas to the Kailasa Temple
        </h2>

        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[560px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783596104/16_Ajanta_Caves_overview_vuouh8.jpg"
              alt="Ellora Cave 10 Vishvakarma Chaitya interior with teaching Buddha and carved vaulted ceiling"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2 text-[12px] text-gray-600 font-light leading-relaxed">
            Ellora Cave 10 (Vishvakarma Chaitya) showing the vaulted nave and
            teaching Buddha over the stupa (via Wikimedia Commons).
          </figcaption>
        </figure>

        <p className="text-[16px] sm:text-[17px] text-gray-700 leading-relaxed font-normal">
          Ellora&apos;s Buddhist caves feature intricate multi-level viharas and Cave 10,
          the Vishvakarma Chaitya Hall. Cave 10 has an impressive vaulted nave, stone
          railings, and a Buddha in teaching posture above the stupa. Light from the
          horseshoe window in the facade illuminates the Buddha, producing one of the
          most photographed interiors at Ellora. Cave 5 stands out for its unusually
          large and well-arranged hall with stone benches running its full length.
        </p>

      </div>
    </section>
  );
}
