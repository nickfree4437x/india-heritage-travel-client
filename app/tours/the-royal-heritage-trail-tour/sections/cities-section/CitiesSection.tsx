
"use client";

import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";
import Image from "next/image";

const cities = [
  {
    id: "delhi",
    title: "Delhi – Historic Landmarks, Culture & Heritage",
    desc: "Begin your journey in India's capital, a city where centuries of history meet modern life. Explore iconic landmarks such as the Red Fort, Jama Masjid, Qutub Minar and Humayun's Tomb. Experience the charm of Old Delhi through its traditional markets, lively streets and rich cultural heritage.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534424/delhi_xcp2n1.jpg",
    alt: "Historic landmarks, monuments and cultural heritage of Delhi",
  },
  {
    id: "mandawa",
    title: "Mandawa – Painted Havelis & Shekhawati Heritage",
    desc: "Discover Mandawa, a historic town in Rajasthan's Shekhawati region, renowned for its beautifully painted havelis and intricate frescoes. Walk through its traditional streets, admire the artistic details of historic mansions and experience the region's distinctive architecture, local culture and heritage.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534461/mandawa_vgoahc.jpg",
    alt: "Traditional painted havelis and fresco architecture in Mandawa Rajasthan",
  },
  {
    id: "jaipur",
    title: "Jaipur – Royal Palaces, Historic Forts & Pink City",
    desc: "Explore Jaipur, the famous Pink City of Rajasthan, known for its royal architecture, vibrant markets and cultural traditions. Discover magnificent attractions such as Amber Fort, Hawa Mahal, City Palace, Jantar Mantar and Jal Mahal. Experience the city's colourful bazaars and the legacy of its royal past.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534507/jaipur_bvgekd.jpg",
    alt: "Jaipur Pink City with its historic palaces, forts and heritage architecture",
  },
  {
    id: "agra",
    title: "Agra – Taj Mahal & Mughal Heritage",
    desc: "Continue to Agra, home to the world-famous Taj Mahal and remarkable Mughal architecture. Admire the beauty of the Taj Mahal, explore the historic Agra Fort and discover the artistic and architectural heritage that makes this city an important part of India's cultural history.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534537/agra_my5ltf.jpg",
    alt: "Taj Mahal and historic Mughal architecture in Agra",
  },
];

export default function CitiesSection() {
  return (
    <div className="space-y-8 md:space-y-12">
      <WhyChooseSection />

      {cities.map((city) => (
        <div
          key={city.id}
          id={city.id}
          className="w-full scroll-mt-24 md:scroll-mt-28"
        >
          {/* TITLE */}
          <h3 className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-4">
            {city.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-light md:text-[14px] text-justify">
            {city.desc}
          </p>

          {/* IMAGE */}
          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            {city.img && (
              <Image
                src={city.img}
                alt={city.alt}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 1200px"
                className="w-full h-auto max-h-[500px] object-cover"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
