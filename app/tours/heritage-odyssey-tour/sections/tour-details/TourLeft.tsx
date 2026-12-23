"use client";

import Image from "next/image";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

const places = [
  {
    id: "delhi",
    title: "Delhi – History, Heritage & Culture",
    description:
      "Discover Delhi, a fascinating blend of history and modernity. Explore Old Delhi's vibrant streets, historic landmarks, Mughal-era architecture, and cultural experiences while discovering the heritage of India's capital.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539363/delhi_aoi77f.webp",
    alt: "Historic landmarks and architecture in Delhi, India",
  },
  {
    id: "jaipur",
    title: "Jaipur – The Pink City & Royal Heritage",
    description:
      "Jaipur, the Pink City and heart of Rajasthan, is renowned for its grand forts, magnificent palaces, historic landmarks, and vibrant bazaars. Discover the city's rich royal heritage and traditional Rajasthani culture.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539407/jaipur_f6patm.webp",
    alt: "Amber Fort and royal architecture in Jaipur, Rajasthan",
  },
  {
    id: "agra",
    title: "Agra – Taj Mahal & Mughal Heritage",
    description:
      "Agra brings India's Mughal heritage to life through magnificent monuments, historic forts, and vibrant marketplaces. Discover the iconic Taj Mahal, a timeless symbol of love and one of India's most celebrated heritage landmarks.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539444/agra_ffjtu6.jpg",
    alt: "Taj Mahal in Agra, India",
  },
  {
    id: "ajanta",
    title: "Ajanta & Ellora – An Ancient Canvas Carved in Rock",
    description:
      "The Ajanta and Ellora Caves are UNESCO World Heritage Sites renowned for their ancient rock-cut architecture, intricate sculptures, and remarkable cave paintings. Together, they showcase India's extraordinary artistic and architectural heritage.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539485/ajanta_fiwigv.webp",
    alt: "Ancient rock-cut caves and sculptures of Ajanta and Ellora",
  },
  {
    id: "cochin",
    title: "Cochin – Colonial Heritage & Cultural Traditions",
    description:
      "Cochin, historically known as Cochin and often called the Queen of the Arabian Sea, is a vibrant port city in Kerala with a rich heritage of spice trading. Its streets reflect a fascinating blend of colonial architecture, cultural traditions, and modern urban life. As an important commercial hub, Kochi offers visitors a glimpse into Kerala’s maritime history and diverse cultural influences.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539525/cochin_pfsgid.webp",
    alt: "Historic Fort Kochi waterfront and colonial architecture",
  },
  {
    id: "alleppey",
    title: "Alleppey – Kerala Backwaters & Houseboats",
    description:
      "Alleppey, officially known as Alappuzha, is a beautiful Kerala destination often called the “Venice of the East” for its scenic canals, lagoons, and backwaters. Surrounded by lush paddy fields, coconut groves, and tranquil waterways, it offers visitors memorable houseboat cruises and a glimpse into Kerala's traditional village life. The town is also famous for the Nehru Trophy Boat Race, attracting visitors from across India and beyond. With its rich cultural heritage and natural beauty, Alleppey is an ideal destination for travelers seeking a peaceful and authentic backwater experience.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539595/alleppey_bddwmy.webp",
    alt: "Traditional houseboats on the Alleppey backwaters, Kerala",
  },
  {
    id: "thekkady",
    title: "Thekkady – Where Nature Rules",
    description:
      "Located in the Idukki district of Kerala, Thekkady is a beautiful destination known for its lush greenery, scenic landscapes, and rich wildlife. It is home to the famous Periyar National Park and Wildlife Sanctuary, which offers visitors an opportunity to explore the region's diverse flora and fauna in their natural surroundings. The picturesque Periyar Lake, nestled within the sanctuary, is popular for boat cruises that allow travelers to enjoy the surrounding forest landscapes and observe wildlife along the water's edge. With its tranquil atmosphere, spice plantations, and breathtaking natural beauty, Thekkady offers a memorable experience for nature lovers and wildlife enthusiasts.",
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539634/thekkady_aahblp.webp",
    alt: "Periyar Lake surrounded by green landscapes in Thekkady",
  },
  {
    id: "munnar",
    title: "Munnar – Tea Plantations & Hill Landscapes",
    description:
      `Munnar, the picturesque hill station of Kerala, is nestled in the Western Ghats and is renowned for its rolling tea plantations, mist-covered mountains, and breathtaking natural beauty. Often referred to as the 'Kashmir of South India', Munnar offers visitors a peaceful retreat surrounded by lush green valleys, waterfalls, and scenic landscapes.
      The region is home to sprawling tea estates, wildlife sanctuaries, and diverse flora and fauna, making it a paradise for nature lovers and photographers. Visitors can explore tea museums, enjoy panoramic viewpoints, and experience the serene atmosphere that makes Munnar one of South India's most sought-after travel destinations.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539698/munnar_rohruu.webp",
    alt: "Tea plantations and rolling hills in Munnar, Kerala",
  },
  {
    id: "mumbai",
    title: "Mumbai – Colonial Heritage & Iconic Landmarks",
    description:
      `Mumbai, famously known as the "City of Dreams", is India's financial capital and one of the country's most vibrant metropolitan cities. Located along the Arabian Sea, Mumbai is renowned for its iconic landmarks, diverse culture, colonial architecture, and dynamic lifestyle. The city perfectly blends modern skyscrapers with historic monuments, creating a unique urban experience.
       Visitors can explore famous attractions such as the Gateway of India, Marine Drive, Chhatrapati Shivaji Maharaj Terminus, and the bustling local markets that showcase the city's energy and character. As the heart of India's film industry and a hub of culture, commerce, and entertainment, Mumbai offers unforgettable experiences for travelers seeking history, culture, and modern city life.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779539735/mumbai_sl8woj.webp",
    alt: "Gateway of India and historic waterfront in Mumbai",
  },
];

export default function TourLeft() {
  return (
    <div className="space-y-8 md:space-y-12">

      <WhyChooseSection/>

      {places.map((place, index) => (
        <section
          key={index}
          id={place.id}
          className="scroll-mt-24 space-y-6"
        >
          {/* Title */}
          <h3 className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-2">
            {place.title}
          </h3>
          {/* Description */}
          <p className="text-gray-700 mb-4 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14px] text-justify">
            {place.description}
          </p>

          {/* Image */}
          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
            <Image
              src={place.image}
              alt={place.alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        </section>
      ))}

    </div>
  );
}