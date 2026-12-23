"use client";

import Image from "next/image";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

const cities = [
  {
    id: "delhi",
    title: "Delhi – History, Heritage & Culture",
    desc: "Discover Delhi, a vibrant city where history, heritage, and modern life come together. Explore the charm of Old Delhi, with its colourful streets, rich traditions, historic landmarks, and diverse cultural experiences that reflect the many shades of India's heritage.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533070/delhi_thhw1n.jpg",
    alt: "Historic landmarks and architecture in Delhi, India",
  },
  {
    id: "mandawa",
    title: "Mandawa – Timeless Heritage & Frescoed Havelis",
    desc: "Mandawa is a charming town where walls tell stories of art and history. Explore this Rajasthani gem, known for its beautifully frescoed havelis, colourful streets, and intricate wall paintings. Every corner reflects the region's rich artistic traditions and architectural heritage, making Mandawa a living gallery of Rajasthan's cultural past.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533104/mandawa_zuzxve.jpg",
    alt: "Fresco-painted havelis and traditional architecture in Mandawa, Rajasthan",
  },
  {
    id: "pushkar",
    title: "Pushkar – Sacred Lake, Temples & Cultural Heritage",
    desc: "Pushkar is a sacred town in Rajasthan, known for its holy lake and the famous Brahma Temple, one of the few temples dedicated to Lord Brahma. It is an important pilgrimage destination for Hindus. The annual Pushkar Camel Fair, held around Kartik Purnima in November, brings together camels, horses, cattle, and visitors from across the world for a vibrant celebration of Rajasthan's culture and traditions.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533145/pushkar_pauuti.jpg",
    alt: "Pushkar Lake and historic temples in Rajasthan",
  },
  {
    id: "bundi",
    title: "Bundi – Historic Palaces, Stepwells & Heritage",
    desc: "Bundi is an enchanting town known for its narrow lanes, blue-painted houses, and historic temples at every turn. Explore its magnificent palaces, intricate stepwells, and vibrant markets to experience the rich culture and architectural heritage of Rajasthan. With its peaceful atmosphere and beautiful surroundings, Bundi offers a memorable experience away from the usual tourist trails.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533313/bundi_nfbpb6.png",
    alt: "Traditional blue houses and historic architecture in Bundi, Rajasthan",
  },
  {
    id: "ranthambore",
    title: "Ranthambore – Tiger Safaris & Wildlife Adventure",
    desc: "Ranthambore is a renowned wildlife destination in the heart of Rajasthan, famous for its majestic Bengal tigers and lush forest landscapes. Explore Ranthambore National Park, visit the historic Ranthambore Fort and the Trinetra Ganesh Temple, and experience thrilling jungle safaris while discovering the region's rich wildlife and natural beauty.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533349/ranthambore_hynmaj.jpg",
    alt: "Bengal tiger in Ranthambore National Park, Rajasthan",
  },
  {
    id: "jaipur",
    title: "Jaipur – Pink City, Forts & Royal Heritage",
    desc: "Jaipur, famously known as the Pink City, is the capital of Rajasthan and a UNESCO World Heritage City. It is one of the state's most popular tourist destinations, renowned for its magnificent forts, royal palaces, vibrant local markets, traditional cuisine, and rich cultural heritage. The city offers a wonderful blend of history, architecture, and local experiences.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533393/jaipur_ievso0.jpg",
    alt: "Amber Fort and historic royal architecture in Jaipur",
  },
  {
    id: "agra",
    title: "Agra – Taj Mahal, Mughal Heritage & History",
    desc: "Agra is world-famous for the magnificent Taj Mahal, a UNESCO World Heritage Site and one of the Seven Wonders of the World. Discover the romantic history behind this iconic monument while exploring the city's rich Mughal heritage, historic tombs, grand forts, and vibrant local markets. Agra offers a fascinating glimpse into India's royal past and architectural legacy.",
    img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779533437/agra_ryrd0q.jpg",
    alt: "Taj Mahal in Agra, India",
  },
];

export default function CitiesSection() {
  return (
    <div className="space-y-8 md:space-y-12">

      <WhyChooseSection/>

      {cities.map((city) => (
        <div key={city.id} id={city.id} className="w-full scroll-mt-24 md:scroll-mt-28">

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
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>

        </div>
      ))}

    </div>
  );
}