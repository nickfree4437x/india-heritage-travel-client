import Link from "next/link";

export default function VisitorTipsSection() {
  return (
    <section id="visitor-tips" className="w-full bg-white py-5 sm:py-7">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[19px] sm:text-[22px] md:text-[24px] font-semibold text-[#2c2c2c] tracking-wide mb-4">
          Visitor Tips: Walking, Accessibility, Photography, Guides &amp; Dress
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[15px] sm:text-[16px] text-gray-700 leading-relaxed font-light">
          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Walking &amp; Accessibility
            </h3>
            <p>
              Ellora has an easy access route since the caves lie on a cliff
              alongside a road, with Cave 16 (Kailasa) located near the entrance.
              At Ajanta, you have to take a trek up steps and slopes within the ravine,
              which may be a strain for elderly individuals and a problem for those using wheelchairs.
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Photography &amp; Lighting
            </h3>
            <p>
              Flash cameras are absolutely forbidden in the painted caves of Ajanta to conserve
               the delicate mineral colors used. Some rooms have poor lighting, particularly the 
               deep viharas and side shrines, hence the need for a hand held torch to enable you 
               see the ceiling carvings and sculptures without having to touch the walls.
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Hiring a Local Guide
            </h3>
            <p>
               A knowledgeable guide plays an important role especially at Ajanta 
               where the Jataka stories and iconography are easily missed in the absence of context.
                Licensed guides from the area may be arranged at the entrance; it is always wise to check
                 the language, duration, and cost of the tour before commencing.
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              What to Wear &amp; Bring
            </h3>
            <p>
              Choose clothes which are breathable and comfortable. Wear sunscreen and comfortable walking shoes.
               Take along drinking water and some loose cash. If you plan to visit active temples such as the one 
               at Grishneshwar, make sure that you follow the etiquette of a temple.
              
              {" "}
              <Link
                href="https://indiaheritagetravel.com/blog/cultural-etiquette-for-women-travellers-india"
                className="hover:underline font-normal text-[#7C5C38]"
              >
                what to wear in India
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
