
"use client";

import Image from "next/image";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function DestinationSection() {
  const destinations = [
    {
      id: "delhi",
      title: "Delhi – Historic Landmarks, Heritage & Cultural Experiences",
      desc: "Discover Delhi, India's historic capital, where centuries of heritage meet modern city life. Explore the historic streets of Old Delhi, iconic monuments, grand architecture, and vibrant local markets. As an important destination on this North India tour, Delhi offers a fascinating introduction to India's history, culture, and traditions.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530004/Delhi_ne7mnp.jpg",
      alt: "Historic monuments and heritage architecture in Delhi, India",
    },
    {
      id: "mandawa",
      title: "Mandawa – Painted Havelis & Shekhawati Heritage",
      desc: "Explore Mandawa, a historic town in Rajasthan's Shekhawati region, renowned for its beautifully frescoed havelis and traditional architecture. Walk through its heritage streets to admire intricate wall paintings, ornate mansions, and artistic details that reflect Rajasthan's rich cultural and architectural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530066/mandawa_ook3yh.jpg",
      alt: "Traditional fresco painted havelis in Mandawa, Rajasthan",
    },
    {
      id: "jaipur",
      title: "Jaipur – The Pink City & Royal Rajasthani Heritage",
      desc: "Discover Jaipur, the Pink City of India and the capital of Rajasthan, known for its magnificent forts, royal palaces, and historic architecture. Explore famous landmarks, experience traditional Rajasthani culture, sample local cuisine, and browse colourful markets showcasing the city's rich royal heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530100/jaipur_j3pbrw.jpg",
      alt: "Historic forts and royal palace architecture in Jaipur, Rajasthan",
    },
    {
      id: "agra",
      title: "Agra – Taj Mahal & Magnificent Mughal Heritage",
      desc: "Visit Agra, home to the world-famous Taj Mahal and some of India's finest Mughal architectural landmarks. Discover the historic Agra Fort, remarkable tombs, and impressive monuments that reflect the grandeur of the Mughal Empire. Agra is an essential highlight of a North India heritage tour.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530129/agra_gkd9qu.jpg",
      alt: "Taj Mahal, an iconic example of Mughal architecture in Agra, India",
    },
    {
      id: "orchha",
      title: "Orchha – Royal Palaces, Historic Temples & Heritage",
      desc: "Discover Orchha, a historic town in Madhya Pradesh celebrated for its magnificent palaces, temples, and riverside heritage. Explore the impressive Orchha Fort complex, traditional murals, cenotaphs, and the renowned Raja Ram Temple. Its distinctive blend of Rajput and Mughal architectural influences makes Orchha a memorable cultural stop on this North India tour.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530156/orchha_kzyxnx.jpg",
      alt: "Historic royal palaces and cenotaphs in Orchha, Madhya Pradesh",
    },
    {
      id: "khajuraho",
      title: "Khajuraho – UNESCO World Heritage Temples & Stone Carvings",
      desc: "Explore Khajuraho, renowned for its UNESCO World Heritage-listed temples and extraordinary stone carvings. Admire the distinctive Nagara-style architecture, intricate sculptures, and artistic craftsmanship across its historic Hindu and Jain temple complexes. Khajuraho offers a remarkable insight into India's ancient art, architecture, and cultural heritage.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530191/khajuraho_wiqvfk.jpg",
      alt: "Intricate stone sculptures at the UNESCO World Heritage temples of Khajuraho, India",
    },
    {
      id: "varanasi",
      title: "Varanasi – Spiritual Heritage, Ganga Ghats & Sacred Traditions",
      desc: "Experience Varanasi, one of India's oldest living cities and an important centre of spiritual heritage. Explore the historic Ganga Ghats, enjoy an early-morning boat ride along the sacred Ganges, witness traditional riverside rituals, and experience the mesmerising evening Ganga Aarti. Varanasi adds a distinctive spiritual experience to this North India cultural tour.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530223/varanasi_lvzh5r.jpg",
      alt: "Historic Ganga Ghats and evening Ganga Aarti in Varanasi, India",
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12">
      <WhyChooseSection />

      {destinations.map((item) => (
        <div
          key={item.id}
          id={item.id}
          className="max-w-5xl scroll-mt-20 md:scroll-mt-24"
        >
          {/* Destination Heading */}
          <h3
            className="
              text-[16px] sm:text-[20px] md:text-[22px]
              tracking-wide
              text-[#2c2c2c]
              font-semibold
              mb-4
            "
          >
            {item.title}
          </h3>

          {/* Destination Description */}
          <p
            className="
              text-gray-700
              mb-6
              leading-relaxed
              text-[12px] sm:text-[13px]
              font-[300]
              md:text-[14px]
              text-justify
            "
          >
            {item.desc}
          </p>

          {/* Destination Image */}
          <div className="w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            <Image
              src={item.img}
              alt={item.alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
