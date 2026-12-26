import Image from "next/image";

const caveGroups = [
  {
    heading: "Caves 1 and 2 (and Cave 4)",
    items: [
      {
        title: "Cave 1: Bodhisattva Padmapani & Vajrapani",
        description:
          "Created by Varahadeva, who was minister to the Vakataka King Harishena, this magnificent vihara has the famous ‘Dying Princess’ mural painting, which portrays Sundari swooning on hearing the news about her husband Nanda becoming a monk.",
      },
      {
        title: "Cave 2: Painted Ceilings and Jataka Stories",
        description:
          "Features include elaborately decorated ceiling medallions, flower designs, and narrative scenes depicting tales of the life of the Buddha.",
      },
      {
        title: "Cave 4: Ajanta's Largest Vihara",
        description:
          "which was excavated for residential purposes in lieu of chaitya hall, comprises a large pillared assembly chamber, deep facade, and series of cells for monks",
      },
    ],
  },
  {
    heading: "Caves 16 and 17",
    items: [
      {
        title: "Cave 16: The 'Dying Princess' Panel",
        description:
          "This majestic vihara was built by Varahadeva, the minister to the Vakataka king Harishena and comprises the famous 'Dying Princess' painting where the princess Sundari collapses after knowing that her husband Nanda had become a monk.",
      },
      {
        title: "Cave 17: Richly Preserved Narrative Galleries",
        description:
          "Ajanta Cave No. 17 is one of the well preserved painted caves in Ajanta with paintings that include Jataka paintings like Simhala Avadana and Vishvantara Jataka.",
      },
    ],
  },
  {
    heading: "Caves 9, 10, 19 and 26 (Chaitya Halls)",
    items: [
      {
        title: "Caves 9 and 10: Early Chaitya  Grihas",
        description:
          "These apsidal shrines from the early Satavahana period (2nd to 1st centuries BCE) mimic the construction of wooden ribs vaulting on stone basalt with a central stupa.",
      },
      {
        title: "Caves 19 and 26: Later Mahayana Chaitya Halls",
        description:
          "Cave 19 and 26, dating back to the 5th to 6th centuries CE, bring innovation to the prayer hall design in terms of their beautifully sculpted facades, Buddha statue at the stupa, and Reclining Buddha at Cave 26.",
      },
    ],
  },
];

export default function AjantaArchitectureSection() {
  return (
    <section id="ajanta-must-see" className="w-full bg-white pt-0 pb-7 sm:pt-1 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-3">
          Ajanta&apos;s Must See Caves
        </h2>

        {/* Image */}
        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm bg-[#faf8f5]">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783594232/Ajanta_Cave_6_plan_k9awyi.jpg"
              alt="Architectural floor plan of Cave 6 monastery (vihara) at Ajanta Caves showing central hall and cells"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-contain"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Measured floor plan of Ajanta Cave 6, showing the pillared central
            vihara hall and surrounding monastic cells (via Wikipedia Commons).
          </figcaption>
        </figure>

        {/* Structural overview */}
        <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light mb-4 md:mb-6">
          Ajanta&apos;s 30 caves at Ajanta are named serially from east to
         west along the horseshoe cliff and not in chronological order.
         They are categorized into two types of architecture <em> chaitya grihas </em>  (apex ended worship chambers with a stupa), and <em>viharas</em> (monastery
         chambers having a square shape with pillars). If you have 3 to
         4 hours at Ajanta, concentrate on the following three groups.
        </p>

        {/* Grouped Highlights */}
        <div className="space-y-6">
          {caveGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-3">
                {group.heading}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.title}
                    className="border border-gray-200 rounded-md p-5"
                  >
                    <h4 className="text-[15px] sm:text-[16px] font-semibold text-[#2c2c2c] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
