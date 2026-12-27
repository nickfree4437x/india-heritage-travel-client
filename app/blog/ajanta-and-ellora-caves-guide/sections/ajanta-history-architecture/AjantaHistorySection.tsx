import Image from "next/image";
import Link from "next/link";

export default function AjantaHistorySection() {
  return (
    <section id="ajanta-history" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-3">
          Ajanta Caves: History in Brief
        </h2>

        {/* Image */}
        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783593923/pexels-roman-saienko-1867764487-31912390_zdwens.jpg"
              alt="Horseshoe-shaped basalt gorge of Ajanta Caves overlooking the Waghora River, Maharashtra, India"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Ajanta Caves carved along the curved basalt cliff above the Waghora
            River (photograph via Pexels).
          </figcaption>
        </figure>

        {/* Subsections */}
        <div className="space-y-5 text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light">
          <div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1"> 
              The Two Building Phases
            </h3>
            <p>
              The 30 rock  cut caves at Ajanta were excavated across two distinct
              periods separated by several centuries, as documented in{" "}
              <Link
                href="https://whc.unesco.org/en/list/242/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                UNESCO&apos;s Ajanta Caves listing
              </Link>
              The initial period, approximately from the 2nd century B.C.E. to the 1st century C.E., was supported by the 
              Satavahana rulers and included early prayer halls and monasteries associated with early
              {" "}
              <Link
                href="https://indiaheritagetravel.com/blog/sanchi-stupa-travel-guide"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Buddhist heritage at Sanchi
              </Link>
              . After a long pause, a flourishing second phase under Vakataka
              king Harishena (c. 460 to 480 CE, continuing into the 6th century)
              created the majority of the viharas and almost all of Ajanta&apos;s
              celebrated narrative paintings.
            </p>
          </div>

          <div>
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1">
              Rediscovery in 1819
            </h3>
            <p>
               Patronage having moved out of the Deccan region after the 6th,
              7th centuries, monastic activity at Ajanta declined and was overtaken by
              vegetation. As per{" "}
              <Link
                href="https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ajanta-caves"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                Incredible India&apos;s Ajanta page
              </Link> 
              , the site was mostly inaccessible until April
              1819, when British officer John Smith chanced upon the curving facade
              of Cave 10 beyond the gorge of the river Waghora while hunting tigers
              in the Indhyadri range.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
