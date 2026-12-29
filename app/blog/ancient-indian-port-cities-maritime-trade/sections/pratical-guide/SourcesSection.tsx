
import Link from "next/link";

const sources = [
  {
    label:
      "UNESCO World Heritage Centre - Archaeological Remains of a Harappa Port-Town, Lothal (Tentative List)",
    url: "https://whc.unesco.org/en/tentativelists/5918/",
  },
  {
    label:
      "Kerala Tourism - Pattanam: Archaeological Excavations and Maritime Trade",
    url: "https://www.keralatourism.org/muziris/historical-sites/pattanam",
  },
  {
    label:
      "Kerala Tourism - Muziris Heritage Project",
    url: "https://www.keralatourism.org/muziris",
  },
  {
    label:
      "Incredible India (Ministry of Tourism) - Arikamedu, Puducherry",
    url: "https://www.incredibleindia.gov.in/en/puducherry/puducherry/arikamedu",
  },
  {
    label:
      "Department of Art and Culture, Government of Puducherry - History and Arikamedu",
    url: "https://art.py.gov.in/history",
  },
  {
    label:
      "IGNCA - Project Mausam: Historical Background of Indian Ocean Maritime Trade",
    url: "https://ignca.gov.in/project-mausam/historical-background/",
  },
  {
    label:
      "IGNCA - Maritime Landscapes and Coastal Architecture: The Long Coastline of India",
    url: "https://ignca.gov.in/mausam/Mausam_Concept.pdf",
  },
  {
    label:
      "Antiquity Journal - The External Connections of Early Historic Pattanam, India",
    url: "https://www.antiquity.ac.uk/projgall/tomber315",
  },
  {
    label:
      "Journal of Archaeological Research - Archaeology of Trade in the Western Indian Ocean, 300 BC–AD 700",
    url: "https://link.springer.com/article/10.1007/s10814-014-9075-7",
  },
  {
    label:
      "Purba Medinipur District Administration - History of Tamralipta (Tamluk)",
    url: "https://purbamedinipur.gov.in/history/",
  },
  {
    label:
      "Indira Gandhi National Centre for the Arts - Lothal: A Harappan Port Town Revisited",
    url: "https://ignca.gov.in/Asi_data/87930.pdf",
  },
];

export default function SourcesSection() {
  return (
    <section
      id="sources"
      className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2">
            Sources and Last Reviewed
          </h2>

          <p className="text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 font-light mb-5">
            <strong>Last reviewed:</strong>{" "}
            <time dateTime="2026-12-29">29 December 2026</time>.
            Historical interpretations, archaeological findings and
            site identifications may evolve as new research becomes
            available. Visitor access, facilities, opening hours and
            travel arrangements should be confirmed with the relevant
            local authorities before planning a visit.
          </p>

          <ul className="space-y-1.5 text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 font-light list-disc list-inside">
            {sources.map((source) => (
              <li key={source.url}>
                <Link
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-[#7C5C38]"
                >
                  {source.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
