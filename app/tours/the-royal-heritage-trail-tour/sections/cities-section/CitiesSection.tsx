
"use client";

import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";
import Image from "next/image";

const cities = [
  {
    id: "delhi",
    title: "Delhi – History, Heritage & Modern Culture",
    desc: "Begin your journey in India's capital, a city where history and modern life come together. Explore its historic monuments, vibrant streets and cultural landmarks before heading towards the Himalayan landscapes of Spiti Valley.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542152/delhi_x74w1o.jpg",
    alt: "Delhi historic landmarks and city architecture",
  },
  {
    id: "chandigarh",
    title: "Chandigarh – Modern Architecture & Green Spaces",
    desc: "Discover Chandigarh, a beautifully planned city known for its modern architecture, organised layout and green spaces. Visit the creative Rock Garden and enjoy the peaceful surroundings of Sukhna Lake before continuing towards the mountains.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542249/chandigarh_dtlwll.jpg",
    alt: "Chandigarh city architecture and landscaped surroundings",
  },
  {
    id: "manali",
    title: "Manali – Himalayan Landscapes & Mountain Charm",
    desc: "Surrounded by the majestic Himalayas, Manali welcomes you with scenic mountain views, the flowing Beas River and charming local streets. Explore Hadimba Devi Temple, Old Manali and Mall Road while experiencing the natural beauty and culture of this popular hill station.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542288/manali_a5vjkq.jpg",
    alt: "Manali hill station surrounded by Himalayan mountains",
  },
  {
    id: "chandratal",
    title: "Chandratal – The Mesmerising Moon Lake",
    desc: "Experience the breathtaking beauty of Chandratal Lake, a high-altitude Himalayan lake surrounded by dramatic mountain landscapes. Enjoy the peaceful atmosphere, scenic surroundings and unforgettable views of this remarkable destination in Himachal Pradesh.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542330/chandratal_wbcvan.jpg",
    alt: "Chandratal Lake surrounded by the Himalayan mountains",
  },
  {
    id: "kaza",
    title: "Kaza – The Heart of Spiti Valley",
    desc: "Explore Kaza, the main town of Spiti Valley, known for its rugged mountain scenery, traditional settlements and unique Himalayan culture. Experience the local atmosphere and discover the charm of this remote mountain destination.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542371/kaza_bd6oix.jpg",
    alt: "Kaza town and rugged mountain landscapes in Spiti Valley",
  },
  {
    id: "tabo",
    title: "Tabo – Ancient Buddhist Heritage & Monastery",
    desc: "Step into the spiritual heritage of Tabo, home to the historic Tabo Monastery, founded in 996 CE. Discover its ancient murals, traditional Buddhist artwork and peaceful surroundings, offering a glimpse into the rich cultural and spiritual history of Spiti Valley.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542416/tabo_f01iq9.jpg",
    alt: "Ancient Tabo Monastery and Buddhist heritage in Spiti Valley",
  },
  {
    id: "langza",
    title: "Langza – Fossils, Mountain Views & Golden Buddha",
    desc: "Visit the beautiful Himalayan village of Langza, famous for its golden Buddha statue, traditional village life and fossil-rich surroundings. Enjoy spectacular mountain views and explore nearby Komic and Hikkim to experience the distinctive culture and landscapes of Spiti Valley.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542458/langza_zi9ccp.webp",
    alt: "Golden Buddha statue and Himalayan landscape in Langza village",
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
          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14px] text-justify">
            {city.desc}
          </p>

          {/* IMAGE */}
          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            <Image
              src={city.img}
              alt={city.alt}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
