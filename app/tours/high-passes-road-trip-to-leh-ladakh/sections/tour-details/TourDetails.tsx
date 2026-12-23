"use client";

import Image from "next/image";
import HighlightsInclusions from "../hightlight/HighlightsInclusions";
import Itinerary from "../itinerary/Itinerary";
import ExcludedServices from "@/app/tours/majestic-golden-triangle-tour/components/pricing/ExcludedServices";
import DetailedItineraryIntro from "@/src/tours/book-now/sections/itinerary/DetailedItinerary";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function TourDetails() {
  const cities = [
    {
      id: "delhi",
      title: "Delhi – History, Heritage & Culture",
      desc: "Discover Delhi, a vibrant blend of history and modernity. Explore Old Delhi’s historic streets, iconic landmarks, cultural attractions, and rich heritage while experiencing the contrast between the city’s historic character and modern life.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611394/Delhi-blog-9-scaled_jq0vs9.jpg",
      alt: "Historic landmarks and architecture in Delhi, India",
    },
    {
      id: "chandigarh",
      title: "Chandigarh – Modern Architecture & Heritage",
      desc: `Chandigarh, located at the foothills of the Shivalik Range, is one of India’s best-planned cities and a remarkable example of modern urban design. Designed by renowned architect Le Corbusier, the city is known for its wide roads, green spaces, and distinctive architecture.
          Explore popular attractions such as the Rock Garden, Sukhna Lake, and Capitol Complex, while experiencing Chandigarh’s unique blend of modern design, natural beauty, and cultural attractions.`,
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611530/chandigarh-1-1_yxbpdq.jpg",
      alt: "Rock Garden and modern architecture in Chandigarh",
    },
    {
      id: "manali",
      title: "Manali – Himalayan Landscapes & Adventure",
      desc: `Manali is one of the most popular hill stations in Himachal Pradesh and serves as a gateway to the breathtaking regions of Lahaul, Spiti, and Leh Ladakh. Surrounded by snow-capped Himalayan peaks, lush valleys, dense forests, and flowing rivers, Manali offers spectacular natural beauty throughout the year.
             Known for its adventure activities and scenic landscapes, Manali attracts travelers seeking trekking, river rafting, skiing, and mountain exploration. Visitors can explore famous attractions such as Solang Valley, Rohtang Pass, and traditional Himalayan villages while enjoying the region’s peaceful atmosphere and stunning mountain views.`,
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611574/manali-1-1-e1728021932879_jmguyp.jpg",
      alt: "Snow-capped Himalayan mountains and green valleys in Manali",
    },
    {
      id: "jispa",
      title: "Jispa – Mountain Landscapes & High-Altitude Road Trip",
      desc: "Located in the Lahaul region of Himachal Pradesh, Jispa is nestled along the banks of the Bhaga River. It is a popular stopover for travelers heading to Leh-Ladakh, offering stunning mountain views, peaceful surroundings, and serene landscapes. Known for its trekking routes and campsites, Jispa also serves as a base for exploring the nearby Baralacha La Pass.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611639/jispa-2-1_vjoius.jpg",
      alt: "Jispa village and surrounding mountain landscapes in Himachal Pradesh",
    },
    {
      id: "leh",
      title: "Leh – Monasteries, Heritage & Himalayan Landscapes",
      desc: "Situated at an altitude of approximately 3,500 meters (11,500 ft) above sea level, Leh is famous for its stunning landscapes, vibrant monasteries, and rich cultural heritage. It is also a hub for adventure activities like river rafting , mountain biking & trekking.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611693/leh-4_vtofnh.jpg",
      alt: "Leh Palace and Himalayan mountain landscape in Ladakh",
    },
    {
      id: "nubra",
      title: "Nubra Valley – High-Altitude Desert & Himalayan Landscapes",
      desc: "Nubra Valley is famous for its sand dunes, vibrant monasteries, and stunning landscapes. Situated at a high altitude, it is commonly accessed via Khardung La, a renowned high mountain pass. The valley is known for its double-humped Bactrian camels, picturesque villages, and the meeting of the Shyok and Nubra rivers.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611771/nubra-valley-3_xfhho2.jpg",
      alt: "Nubra Valley sand dunes and Himalayan mountains in Ladakh",
    },
    {
      id: "pangong",
      title: "Pangong Lake – Blue Waters & Himalayan Landscapes",
      desc: "Pangong Lake is a stunning high-altitude lake in Ladakh, stretching approximately 134 kilometers across the India–Tibet region. It is famous for its mesmerizing blue waters, which change shades throughout the day. The lake's breathtaking scenery and serene atmosphere make it a memorable destination for visitors.",
      img: "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779611801/Pangong-Tso-Lake-ladakh_e01byb.jpg",
      alt: "Pangong Lake with blue waters and surrounding Himalayan mountains",
    },
  ];

  return (
    <div className="space-y-8 md:space-y-12">

      <WhyChooseSection/>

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
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>

        </div>
      ))}

      {/* EXTRA SECTIONS */}
      <HighlightsInclusions />
      <div className="space-y-6">
        <Itinerary />
        <ExcludedServices/>
        <DetailedItineraryIntro/>
       </div>

    </div>
  );
}