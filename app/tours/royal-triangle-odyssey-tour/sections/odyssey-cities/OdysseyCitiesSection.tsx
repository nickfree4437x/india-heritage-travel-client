
"use client";

import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";
import Image from "next/image";

export default function OdysseyCitiesSection() {
  const cities = [
    {
      id: "delhi",
      title: "Delhi – History, Heritage & Modern Culture",
      desc: "Discover Delhi, India's vibrant capital, where centuries of history meet modern city life. Explore the historic streets of Old Delhi, magnificent monuments, spiritual landmarks and bustling traditional markets. From its rich cultural heritage to its contemporary lifestyle, Delhi offers a fascinating introduction to India's history and diversity.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535347/delhi_zvevyd.jpg",
      alt: "Historic landmarks and cultural heritage of Delhi, India",
    },
    {
      id: "mandawa",
      title: "Mandawa – Timeless Heritage & Frescoed Havelis",
      desc: "Discover Mandawa, a charming heritage town in Rajasthan's Shekhawati region, known for its beautifully painted havelis and intricate fresco artwork. Walk through its historic streets and admire traditional mansions decorated with colourful murals that reflect the region's artistic traditions, prosperous trading history and architectural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535380/mandawa_knhwkt.jpg",
      alt: "Historic fresco-painted havelis and heritage architecture in Mandawa, Rajasthan",
    },
    {
      id: "jaipur",
      title: "Jaipur – The Pink City & Royal Heritage",
      desc: "Explore Jaipur, the Pink City of Rajasthan, celebrated for its magnificent forts, royal palaces, historic architecture and vibrant bazaars. Discover its rich royal history, traditional Rajasthani crafts, local cuisine and colourful markets. From the impressive Amber Fort to the iconic Hawa Mahal, Jaipur offers an unforgettable experience of Rajasthan's cultural and architectural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535421/jaipur_eplhjn.jpg",
      alt: "Jaipur Pink City and historic Amber Fort in Rajasthan, India",
    },
    {
      id: "agra",
      title: "Agra – Taj Mahal & Mughal Heritage",
      desc: "Discover Agra, home to the world-famous Taj Mahal, a UNESCO World Heritage Site and one of India's most celebrated landmarks. Explore the architectural legacy of the Mughal Empire through magnificent monuments, historic forts and beautiful gardens. Agra offers a fascinating glimpse into India's royal history, Mughal art and architectural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535453/agra_cgybs3.jpg",
      alt: "Taj Mahal and historic Mughal architecture in Agra, India",
    },
    {
      id: "varanasi",
      title: "Varanasi – Spiritual Heritage & Ganga Ghats",
      desc: "Experience Varanasi, one of India's most important spiritual and pilgrimage destinations, also known as Kashi. Located along the sacred Ganges River, the city is renowned for its historic ghats, ancient temples, traditional rituals and vibrant cultural heritage. Discover the atmosphere of the riverfront, witness the famous Ganga Aarti and explore a city deeply connected with spirituality, learning and Indian traditions.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535511/varanasi_djb6cb.jpg",
      alt: "Sacred Ganges riverfront ghats and spiritual heritage of Varanasi, India",
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12">
      <WhyChooseSection />

      {cities.map((item) => (
        <div
          key={item.id}
          id={item.id}
          className="w-full scroll-mt-24 md:scroll-mt-28"
        >
          {/* TITLE */}
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-4">
            {item.title}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-light md:text-[14px]">
            {item.desc}
          </p>

          {/* IMAGE */}
          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            <Image
              src={item.img}
              alt={item.alt}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 960px"
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
