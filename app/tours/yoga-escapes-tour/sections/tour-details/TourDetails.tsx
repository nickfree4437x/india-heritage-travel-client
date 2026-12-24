
"use client";

import Image from "next/image";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function TourDetails() {
  const cities = [
    {
      id: "delhi",
      title: "Delhi – History, Heritage & Modern Culture",
      desc: "Discover India's capital, where centuries of history meet modern city life. Explore magnificent monuments, historic landmarks and vibrant local markets. From the impressive Red Fort and Qutub Minar to the lively streets of Old Delhi, experience the rich heritage, culture and traditions of this fascinating city.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545616/delhi_pls0k0.jpg",
      alt: "Historic monuments and cultural heritage of Delhi, India",
    },
    {
      id: "agra",
      title: "Agra – Taj Mahal & Mughal Heritage",
      desc: "Explore Agra, a historic city renowned for its magnificent Mughal architecture and timeless heritage. Discover the iconic Taj Mahal, a symbol of eternal love, along with the impressive Agra Fort and other historic monuments. Experience the artistic beauty and fascinating stories of India's Mughal past.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545653/agra_f9nytr.webp",
      alt: "Taj Mahal and magnificent Mughal architecture in Agra",
    },
    {
      id: "jaipur",
      title: "Jaipur – The Pink City & Royal Heritage",
      desc: "Discover Jaipur, the beautiful capital of Rajasthan, known for its royal heritage, magnificent forts and colourful markets. Explore architectural landmarks such as Amber Fort, Hawa Mahal and City Palace while experiencing traditional Rajasthani culture, local handicrafts and the timeless charm of the Pink City.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545725/jaipur_br1zcy.jpg",
      alt: "Jaipur Pink City with its historic royal architecture and heritage",
    },
    {
      id: "rishikesh",
      title: "Rishikesh – Yoga, Meditation & Spiritual Wellness",
      desc: "Experience the peaceful atmosphere of Rishikesh, nestled in the Himalayan foothills along the sacred River Ganges. Known as the Yoga Capital of the World, this spiritual destination attracts visitors seeking yoga, meditation and wellness experiences. Explore traditional ashrams, discover ancient spiritual practices and enjoy the natural beauty of this remarkable Himalayan town.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545778/rishikesh_bgk7ym.webp",
      alt: "Rishikesh spiritual town along the River Ganges in the Himalayan foothills",
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12">

      {/* SEO CONTENT BLOCK */}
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
          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14.5px] text-justify">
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
