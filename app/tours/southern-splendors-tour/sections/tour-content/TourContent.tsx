
"use client";

import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";
import Image from "next/image";

const places = [
  {
    id: "mumbai",
    title: "Mumbai – The City of Dreams",
    description: `Mumbai, popularly known as the City of Dreams, is India's vibrant financial and cultural hub. Located along the Arabian Sea, the city offers a fascinating blend of colonial architecture, historic landmarks, coastal attractions, and diverse cultural experiences.

Explore iconic attractions such as the Gateway of India and Chhatrapati Shivaji Maharaj Terminus, a UNESCO World Heritage Site celebrated for its magnificent Victorian Gothic architecture. Discover the charm of Marine Drive, famously known as the Queen's Necklace because of its sparkling nighttime views, and enjoy the lively atmosphere of Juhu Beach.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537797/mumbai_qbqncf.png",
  },
  {
    id: "cochin",
    title: "Cochin – Where History Meets Commerce",
    description: `Cochin, officially known as Kochi, is a historic port city in Kerala popularly associated with the title Queen of the Arabian Sea. For centuries, it played an important role in the international spice trade and developed into a fascinating cultural destination shaped by maritime commerce and colonial influences.

Explore Fort Kochi, where Portuguese, Dutch, British, Chinese, and other cultural influences can be seen in its architecture, streets, and historic landmarks. Discover the city's heritage, diverse communities, traditional markets, and beautiful waterfront surroundings, making Kochi an essential destination on a South India heritage tour.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537833/cochin_xekjvv.png",
  },
  {
    id: "alleppey",
    title: "Alleppey – A World of Coastal Delights",
    description: `Alleppey, officially known as Alappuzha, is one of Kerala's most celebrated backwater destinations and is often called the Venice of the East. Surrounded by the Arabian Sea, tranquil lakes, lagoons, and freshwater waterways, this beautiful coastal town offers a peaceful escape into Kerala's natural landscapes.

Experience traditional houseboat cruises through scenic backwaters, admire lush paddy fields and coconut groves, and discover the everyday life of local communities along the waterways. Alleppey is also famous for the Nehru Trophy Boat Race, a popular cultural event that attracts visitors from across the world. Its natural beauty and traditional charm make it a memorable destination in Kerala.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537866/alleppey_idor2q.png",
  },
  {
    id: "thekkady",
    title: "Thekkady – Where Nature Rules",
    description: `Located in Kerala's Idukki district, Thekkady is a beautiful destination known for its lush forests, scenic landscapes, spice plantations, and diverse wildlife. It is home to Periyar National Park, an important wildlife sanctuary where visitors can explore the region's rich natural environment.

Periyar Lake offers opportunities to enjoy scenic boat cruises and observe wildlife in its natural surroundings. Thekkady is also famous for its fragrant spice plantations, where spices such as pepper, cardamom, and vanilla are cultivated. With experiences including guided trekking, nature walks, and bamboo rafting, Thekkady is an appealing destination for nature lovers and adventure enthusiasts.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537904/thekkady_patui1.png",
  },
  {
    id: "munnar",
    title: "Munnar – South India's Alpine Haven",
    description: `Munnar is a picturesque hill station nestled in the Western Ghats of Kerala, renowned for its rolling green hills, cool climate, scenic valleys, and extensive tea plantations. Often described as one of South India's most beautiful hill destinations, Munnar offers a refreshing escape surrounded by nature.

Located near the meeting point of the Mudhirapuzha, Nallathanni, and Kundaly rivers, the region is known for its tea estates, viewpoints, and rich biodiversity. Visitors can explore tea museums and learn about the history and production of tea, enjoy scenic trekking routes, and discover the beautiful landscapes that make Munnar a favourite destination for nature lovers.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537939/munnar_jtqqzs.png",
  },
  {
    id: "ooty",
    title: "Ooty – The Queen of Hill Stations",
    description: `Ooty, officially known as Udhagamandalam, is a picturesque hill station nestled in the Nilgiri Hills of Tamil Nadu. Famous for its pleasant climate, scenic mountain landscapes, botanical gardens, and beautiful Ooty Lake, the destination offers a relaxing experience surrounded by nature.

The region is also known for its lush tea plantations, rolling hills, and rich tribal heritage. Visitors can discover the unique traditions of the Nilgiri communities, explore local attractions, and enjoy the peaceful atmosphere of this popular South Indian hill station.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537976/ooty_u4yi9g.png",
  },
  {
    id: "mysore",
    title: "Mysore – A City of Cultural Splendour",
    description: `Mysore, also known as Mysuru, is a historic city in Karnataka celebrated for its royal heritage, magnificent architecture, and vibrant cultural traditions. The iconic Mysore Palace is the city's most famous landmark, admired for its elaborate interiors, carved wooden doors, decorative details, and impressive royal architecture.

The city is also renowned for its grand Dasara festival, traditional sandalwood products, handicrafts, and rich cultural heritage. From exploring historic landmarks to discovering local markets and traditional crafts, Mysore offers a fascinating glimpse into Karnataka's royal past.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779538016/mysore_jp2fv2.png",
  },
  {
    id: "hassan",
    title: "Hassan – A Heritage City of Cultural Richness",
    description: `Hassan is a historic destination in Karnataka known for its remarkable Hoysala architecture, ancient temples, and rich cultural heritage. The region preserves some of the finest examples of medieval temple craftsmanship, with intricate stone carvings and architectural details reflecting the artistic achievements of the Hoysala period.

Hassan provides an opportunity to discover Karnataka's historical legacy through its temples, traditional culture, scenic surroundings, and local cuisine. Its heritage attractions make it an important destination for travellers interested in South India's history and architecture.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779538055/hassan_yde8qr.png",
  },
  {
    id: "hampi",
    title: "Hampi – A City of Ancient Treasures",
    description: `Hampi, located in Karnataka, is a UNESCO World Heritage Site renowned for its extraordinary archaeological remains and magnificent monuments of the Vijayanagara Empire. This historic destination is famous for its ancient temples, royal structures, stone monuments, and fascinating ruins spread across a dramatic landscape.

Explore remarkable attractions such as the Vittala Temple, Virupaksha Temple, royal enclosures, and historic marketplaces. The intricate stone carvings and architectural remains offer a glimpse into the grandeur of the Vijayanagara period. With its unique combination of history, architecture, and natural scenery, Hampi is one of India's most fascinating heritage destinations.`,
    image: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779538094/hampi_qak5ew.png",
  },
];

export default function TourContent() {
  return (
    <div className="space-y-8 md:space-y-12">

      <WhyChooseSection />

      {places.map((place) => (
        <section
          key={place.id}
          id={place.id}
          aria-labelledby={`${place.id}-heading`}
          className="mb-16 scroll-mt-24 md:scroll-mt-28"
        >
          <h3
            id={`${place.id}-heading`}
            className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-4"
          >
            {place.title}
          </h3>

          <p className="text-gray-700 mb-6 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14px] text-justify">
            {place.description}
          </p>

          <div className="relative w-full rounded-md overflow-hidden shadow-md -mb-6 md:mb-0">
            <Image
              src={place.image}
              alt={`${place.title} – South India heritage travel destination`}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        </section>
      ))}

    </div>
  );
}
