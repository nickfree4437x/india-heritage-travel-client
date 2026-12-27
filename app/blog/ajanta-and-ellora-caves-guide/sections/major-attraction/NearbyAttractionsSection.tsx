import Image from "next/image";
import Link from "next/link";

const nearbyAttractions = [
  {
    name: "Bibi ka Maqbara",
    description:
      "Commissioned in 1660 in memory of Dilras Banu Begum, Bibi ka Maqbara is often called the 'Taj of the Deccan'. Its white marble dome, charbagh gardens, and reflecting pool look best in soft early morning or late afternoon light.",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783596473/The_Tomb_of_Dilras_Banu_Begum_bbqhrt.jpg",
    alt: "Bibi ka Maqbara white marble mausoleum and gardens in Chhatrapati Sambhajinagar",
    caption: "Bibi ka Maqbara in Chhatrapati Sambhajinagar (via Wikipedia Commons).",
  },
  {
    name: "Daulatabad (Devgiri) Fort",
    description:
      "Rising on a 200 metre conical basalt hill roughly 13 to 15 km northwest of the city on the road to Ellora, Daulatabad Fort is famed for its concentric defensive walls, moat, Chand Minar, and steep stone cut passages.",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783596560/Daulatabad_Fort_a_view_nstlcr.jpg",
    alt: "Daulatabad Fort hilltop citadel and fortifications near Chhatrapati Sambhajinagar",
    caption: "View of Daulatabad Fort on its basalt hill (via Wikipedia Commons).",
  },
  {
    name: "Panchakki Water Mill",
    description:
      "Located inside a 17th century Sufi complex in Chhatrapati Sambhajinagar, Panchakki is a historic water mill powered by water carried through an underground channel to grind grain for pilgrims and visitors.",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783505671/unnamed_1_z3fdaw.webp",
    alt: "Panchakki historic water mill and shaded garden tank in Chhatrapati Sambhajinagar",
    caption: "Panchakki water mill complex in Chhatrapati Sambhajinagar.",
  },
];

export default function NearbyAttractionsSection() {
  return (
    <section id="nearby-attractions" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
          Nearby Attractions: Daulatabad Fort, Bibi ka Maqbara, Panchakki,
          Aurangabad Caves &amp; Grishneshwar
        </h2>

        {/* Featured Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {nearbyAttractions.map((item) => (
            <article key={item.name} className="group">
              <div className="relative w-full h-[220px] sm:h-[250px] bg-[#faf7f3] overflow-hidden rounded-sm">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={80}
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="mt-2.5">
                <p className="text-[12px] text-gray-600 font-light">
                  {item.caption}
                </p>

                <h3 className="mt-2 text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c]">
                  {item.name}
                </h3>

                <p className="mt-1.5 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed text-gray-700 font-light">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Nearby Stops */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 leading-relaxed font-light">
          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Aurangabad Caves
            </h3>
            <p>
              These caves are carved into the hills immediately north of Bibi ka
              Maqbara and comprise of 12 rock cut Buddhist caves, dating back to
              the 6th and 7th centuries, which have many sculpted figures of
              Tantric bodhisattva and Taranas. They form a two hour visit
              extension for day one.
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Grishneshwar Jyotirlinga Temple
            </h3>
            <p>
              Located about 1 to 2 km from the Ellora Caves entrance at Verul,
              Grishneshwar is one of India&apos;s twelve revered Jyotirlinga
              Shiva shrines. Check dress norms and shoe storage arrangements
              before entering the active temple courtyard.
            </p>
          </div>
        </div>

        <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light leading-relaxed">
          Continuing beyond Maharashtra? Explore more{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/hidden-unesco-heritage-sites-in-india"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            lesser known UNESCO sites
          </Link>{" "}
          across India.
        </p>
      </div>
    </section>
  );
}
