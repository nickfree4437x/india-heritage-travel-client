import Image from "next/image";
import Link from "next/link";

export default function KailasaTempleSection() {
  return (
    <section id="kailasa-temple" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-3">
          Kailasa Temple (Cave 16)
        </h2>

        {/* Image */}
        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783595749/Kailash_temple__Ellora_cave_no_15__at_Verul_jlzblf.jpg"
              alt="Kailasa Temple (Cave 16) monolithic Shiva temple carved top-down from basalt at Ellora Caves"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Kailasa Temple (Cave 16) at Verul (Ellora Caves), sculpted downward
            from a single basalt outcrop (via Wikipedia Commons).
          </figcaption>
        </figure>

        {/* Content */}
        <div className="space-y-4 text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light text-justify">
          <p>
            Normally associated with the reign of the Rashtrakuta monarch Krishna I (c.756 to c.773 AD),
             the Kailasa temple located in cave 16, is the signature monument at Ellora and the largest
              monolith rock cut construction in India, as pointed out in the Kailasa story on Indian Culture.
            {" "}
            <Link
              href="https://indianculture.gov.in/stories/kailasa-majestic-temple-ellora"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              Indian Culture&apos;s Kailasa story
            </Link>
            . As opposed to assembling stones from the ground level up, the stone cutters of the temple
            dug three trenches deep down into the basalt mountain to
            create a free standing temple complex including a gate house, Nandi
            shrine, main sanctum and surrounding galleries.




          </p>

          <p>
            The courtyard uncovered is approximately 80 meters long, 45 to 50 meters wide,
             and up to around 32 meters high (measurements vary marginally according to survey).
              Stone elephants on a life size scale seem to hold the platform of the temple, while intricately
               carved panels depict stories of Ramayana, Mahabharata, and myths of Lord Shiva, including the renowned
               sculpture depicting Lord Ravana trying to shake Mount Kailasa. Tourists looking for comparisons between 
               monolithic monuments of India could visit Ellora along with the
            
            {" "}
            <Link
              href="https://indiaheritagetravel.com/blog/mahabalipuram-travel-guide"
              className="hover:underline font-normal text-[#7C5C38] underline"
            >
              rock cut temples at Mahabalipuram
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
