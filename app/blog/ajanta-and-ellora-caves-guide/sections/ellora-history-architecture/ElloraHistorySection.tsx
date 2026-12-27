import Image from "next/image";
import Link from "next/link";

export default function ElloraHistorySection() {
  return (
    <section id="ellora-caves" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-3">
          Ellora Caves: Three Faiths on One Cliff
        </h2>

        {/* Image */}
        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783595354/Ellora_Cave_No._10_1_rttapc.jpg"
              alt="Cave 10 Vishvakarma Chaitya at Ellora Caves with vaulted ceiling ribs and seated Buddha over the stupa"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              quality={80}
              className="object-cover object-center"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Interior of Cave 10 (Vishvakarma Chaitya) at Ellora Caves, featuring
            stone carved ceiling ribs and a teaching Buddha (via Wikipedia
            Commons).
          </figcaption>
        </figure>

        {/* Intro */}
        <p className="text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light text-justify mb-4 md:mb-6">
          Located roughly 30 km northwest of Chhatrapati Sambhajinagar
          (Aurangabad) and about 100 km south of Ajanta, Ellora&apos;s 34
          excavated caves stretch for approximately 2 km along the Charanandri
          basalt escarpment (
          <Link
            href="https://whc.unesco.org/en/list/243/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            UNESCO&apos;s Ellora Caves listing
          </Link>
          ). Whereas Ajanta is wholly Buddhist, Ellora presents Buddhist,
          Hindu, and Jain monuments side by side carved between the 6th and 11th
          centuries CE as documented by{" "}
          <Link
            href="https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            Incredible India&apos;s Ellora page
          </Link>{" "}
          and{" "}
          <Link
            href="https://www.britannica.com/EBchecked/topic/185156/Ellora-Caves"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            Britannica on Ellora
          </Link>
          .
        </p>

        {/* Three Faith Groups */}
        <div className="space-y-5 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light text-justify">
          <div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Buddhist Caves 1 to 12
            </h3>
            <p>
              The Buddhist caves of Ellora, which were primarily excavated during the 6th to 8th century CE on the
              southern edge of the hill range, consist mostly of large multi story monasteries, such as Cave 5,
              which has a large hall and parallel stone benches, and the multi story Tin Thal, Cave 12. The only
              Buddhist prayer hall of Ellora, Cave 10   the Vishvakarma Chaitya Hall   contains a teaching Buddha
              with light from the horseshoe window.

            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Hindu Caves 13 to 29
            </h3>
            <p>


              The 17 caves dedicated to the Hindu deities located on the main cliff (around the 6th to 10th centuries CE) range
              from excavated chambers to large high reliefs. Apart from Cave 16 (the Kailasa Temple see below), one should
              mention Cave 15 (Dasavatara), a two storey cave containing an inscription by the Rashtrakuta ruler
              Dantidurga; Cave 21 (Rameshvara), which features delicate figures of Ganga and Yamuna in its entrance;
              and Cave 29 (Dhumar Lena), which is a cruciform chamber by the seasonal waterfall.
            </p>
          </div>

          <div>
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Jain Caves 30 to 34
            </h3>
            <p>
              The caves from 30 to 34 were carved out during the period from 9th to 11th centuries CE under the Digambara
              Jain sect near the northern end of Ellora, and are much smaller yet finely detailed. Cave 30 or Chhota
              Kailasa is a smaller temple cut out of rock and based on Cave 16; Cave 32 or Indra Sabha consists of a
              monolithic temple in a two storeyed structure, and features finely detailed ceilings with lotuses, depictions
              of Tirthankaras like Mahavira and Parshvanatha and traces of paintings on its walls; and Cave 34.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
