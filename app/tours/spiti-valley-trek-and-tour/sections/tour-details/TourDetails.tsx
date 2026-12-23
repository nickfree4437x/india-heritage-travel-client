
"use client";

import Image from "next/image";
import HighlightsInclusions from "../hightlights/HighlightsInclusions";
import Itinerary from "../itinerary/Itinerary";
import ExcludedServices from "@/app/tours/majestic-golden-triangle-tour/components/pricing/ExcludedServices";
import DetailedItineraryIntro from "@/src/tours/book-now/sections/itinerary/DetailedItinerary";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function TourDetails() {
  const cities = [
    {
      id: "delhi",
      title: "Delhi – History, Heritage & Modern Culture",
      desc: "Discover Delhi, India's capital city, where historic landmarks, vibrant local culture and modern life come together. Explore the heritage of Old Delhi, admire iconic monuments and experience the city's fascinating history and diverse traditions before beginning your Himalayan journey.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542152/delhi_x74w1o.jpg",
    },
    {
      id: "chandigarh",
      title: "Chandigarh – Modern Architecture & Urban Heritage",
      desc: "Chandigarh is renowned for its distinctive modern architecture, planned urban layout and location near the foothills of the Shivalik Range. Designed by renowned architects, the city offers beautifully landscaped gardens, organised streets and a unique architectural character before your journey into the Himalayan landscapes of Spiti Valley.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542249/chandigarh_dtlwll.jpg",
    },
    {
      id: "manali",
      title: "Manali – Himalayan Landscapes & Mountain Experiences",
      desc: "Manali is a popular Himalayan hill station known for its snow-capped mountains, lush valleys, pine forests and scenic surroundings. Serving as an important gateway to the Lahaul and Spiti regions, it offers beautiful mountain landscapes, local experiences and a memorable introduction to the Himalayas.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542288/manali_a5vjkq.jpg",
    },
    {
      id: "chandratal",
      title: "Chandratal – The Beautiful Moon Lake of Himachal Pradesh",
      desc: "Chandratal, meaning Moon Lake, is a spectacular high-altitude lake in Himachal Pradesh known for its crescent shape, crystal-clear waters and dramatic Himalayan surroundings. Surrounded by rugged mountains and seasonal alpine landscapes, Chandratal is one of the most memorable natural highlights of a Spiti Valley tour.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542330/chandratal_wbcvan.jpg",
    },
    {
      id: "kaza",
      title: "Kaza – The Cultural Hub of Spiti Valley",
      desc: "Kaza is the main town and administrative headquarters of Spiti Valley, surrounded by rugged Himalayan mountains and traditional settlements. It serves as an important base for exploring the region's ancient monasteries, remote villages, Buddhist heritage and spectacular mountain landscapes.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542371/kaza_bd6oix.jpg",
    },
    {
      id: "tabo",
      title: "Tabo – The Ajanta of the Himalayas",
      desc: "Tabo is renowned for its ancient Buddhist monastery, dating back to 996 CE, and its remarkable collection of historic murals, sculptures and traditional Buddhist artwork. Often called the Ajanta of the Himalayas, Tabo offers a fascinating glimpse into the spiritual, artistic and cultural heritage of Spiti Valley.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542416/tabo_f01iq9.jpg",
    },
    {
      id: "langza",
      title: "Langza – Golden Buddha, Fossils & Himalayan Landscapes",
      desc: "Langza is a picturesque high-altitude village in Spiti Valley, surrounded by snow-covered mountains, rugged landscapes and green pastures. Famous for its magnificent golden Buddha statue and rich marine fossil deposits, the village offers a unique combination of Himalayan scenery, cultural heritage and geological history.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542458/langza_zi9ccp.webp",
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12">

      <WhyChooseSection />

      {/* DESTINATION SECTIONS */}
      {cities.map((city) => (
        <section
          key={city.id}
          id={city.id}
          aria-labelledby={`${city.id}-heading`}
          className="w-full scroll-mt-24 md:scroll-mt-28"
        >

          {/* TITLE */}
          <h3
            id={`${city.id}-heading`}
            className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-4"
          >
            {city.title}
          </h3>

          {/* DESCRIPTION */}
          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14px] text-justify">
            {city.desc}
          </p>

          {/* IMAGE */}
          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            <Image
              src={city.img}
              alt={`${city.title} – Spiti Valley tour destination`}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>

        </section>
      ))}

      {/* EXTRA SECTIONS */}
      <HighlightsInclusions />

      <div className="space-y-6">
        <Itinerary />
        <ExcludedServices />
        <DetailedItineraryIntro />
      </div>

    </div>
  );
}
