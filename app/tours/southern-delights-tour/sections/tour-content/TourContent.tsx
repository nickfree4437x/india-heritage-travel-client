
"use client";

import ExcludedServices from "@/app/tours/majestic-golden-triangle-tour/components/pricing/ExcludedServices";
import HighlightsInclusions from "../hightlights/HighlightsInclusions";
import ItinerarySection from "../itinerary/ItinerarySection";
import TourSection from "../tour-section/TourSection";
import DetailedItineraryIntro from "@/src/tours/book-now/sections/itinerary/DetailedItinerary";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function TourContent() {
  return (
    <div className="space-y-8 md:space-y-12 w-full">

      <WhyChooseSection />

      <TourSection
        id="cochin"
        title="Cochin – Where History Meets the Sea"
        description={`Cochin, officially known as Kochi, is a historic port city in Kerala, popularly called the Queen of the Arabian Sea. For centuries, it has played an important role in maritime trade, particularly in the spice trade. Its rich history reflects the influence of Arab, Dutch, Portuguese, Chinese and British traders and settlers.

        Explore Fort Kochi, where colonial-era architecture, historic streets and cultural landmarks reveal the city's fascinating past. From its waterfront heritage and traditional trading districts to its diverse communities, Kochi offers a memorable introduction to Kerala's cultural heritage. The city is also home to the Kochi Water Metro, an electric boat-based public transportation network.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536028/cochin_mywjfc.png"
      />

      <TourSection
        id="alleppey"
        title="Alleppey – Explore Kerala's Famous Backwaters"
        description={`Alleppey, officially known as Alappuzha, is one of Kerala's most celebrated backwater destinations and is often called the Venice of the East. Located along the Arabian Sea, the town is surrounded by interconnected lakes, lagoons, canals and freshwater waterways.

        Alleppey is particularly famous for its traditional houseboats, scenic backwater cruises, lush paddy fields and coconut groves. Visitors can experience the peaceful rhythm of local life while travelling through its beautiful waterways. The town is also known for the Nehru Trophy Boat Race, a popular cultural event that attracts visitors from across India and beyond.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536066/alleppey_h0vf7w.png"
      />

      <TourSection
        id="thekkady"
        title="Thekkady – Discover Kerala's Wildlife and Spice Plantations"
        description={`Located in Kerala's Idukki district, Thekkady is a beautiful destination known for its lush landscapes, spice plantations and diverse wildlife. It is home to Periyar National Park and Tiger Reserve, where visitors can experience the region's rich natural environment.

        Periyar Lake offers opportunities to enjoy boat cruises and observe wildlife around the forested surroundings. Thekkady is also famous for its aromatic spice plantations, where visitors can discover the cultivation of spices such as cardamom, black pepper and vanilla. With activities including trekking, nature walks and bamboo rafting, Thekkady offers memorable experiences for nature lovers and adventure enthusiasts.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536097/thekkady_gxn8pa.png"
      />

      <TourSection
        id="munnar"
        title="Munnar – Explore South India's Scenic Tea Hills"
        description={`Munnar is a picturesque hill station in Kerala's Western Ghats, celebrated for its rolling hills, pleasant climate, scenic valleys and extensive tea plantations. Often called the Kashmir of South India, this destination offers beautiful landscapes and a peaceful mountain atmosphere.

        Munnar is famous for its sprawling tea estates, tea museums and factories, where visitors can learn about the region's tea-growing heritage and production process. Its surrounding hills, scenic viewpoints and natural landscapes also make it a popular destination for trekking, sightseeing and nature exploration.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536136/munnar_dqymhf.png"
      />

      <TourSection
        id="madurai"
        title="Madurai – Discover the Cultural Heritage of Tamil Nadu"
        description={`Madurai is one of Tamil Nadu's oldest historic cities and an important centre of South Indian culture, spirituality and heritage. Its history dates back to the Sangam period, when it developed as a prominent centre of trade, literature and cultural activity.

        The city is especially famous for the magnificent Meenakshi Amman Temple, renowned for its colourful gopurams and remarkable Dravidian architecture. Madurai also celebrates vibrant cultural festivals, including the Meenakshi Thirukalyanam. Its traditional flower markets, local crafts and historic landmarks offer visitors an insight into the city's enduring cultural traditions.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1782273001/madurai_tufaei.jpg"
      />

      <TourSection
        id="thanjavur"
        title="Thanjavur – Discover the Legacy of the Chola Dynasty"
        description={`Thanjavur, also known as Tanjore, is a historic city in Tamil Nadu celebrated for its remarkable cultural and architectural heritage. It played an important role in the development of South Indian art, architecture, literature and classical traditions.

        The city is home to the magnificent Brihadeeswara Temple, a UNESCO World Heritage Site and an outstanding example of Chola architecture. Thanjavur is also renowned for its traditional Tanjore paintings, Bharatanatyam, Carnatic music and distinctive handicrafts, including Tanjore dolls and bronze work. Often called the Rice Bowl of Tamil Nadu, the region is also known for its extensive rice cultivation.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1782272522/pexels-roman-saienko-1867764487-37809032_lajzgp.jpg"
      />

      <TourSection
        id="pondicherry"
        title="Pondicherry – Experience French Colonial Heritage"
        description={`Pondicherry, officially known as Puducherry, is a coastal destination in South India known for its distinctive blend of French colonial heritage and Indian culture. Its historic French Quarter features charming colonial buildings, colourful streets and distinctive architectural influences.

        Visitors can explore landmarks such as the Basilica of the Sacred Heart of Jesus, Arulmigu Manakula Vinayagar Temple and the historic Promenade Beach. The nearby Auroville township and Sri Aurobindo Ashram also add to the destination's cultural and spiritual appeal.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536309/pondicherry_f8iddx.png"
      />

      <TourSection
        id="mahabalipuram"
        title="Mahabalipuram – Explore Ancient Rock-Cut Architecture"
        description={`Mahabalipuram, also known as Mamallapuram, is a historic coastal town in Tamil Nadu famous for its remarkable rock-cut monuments, ancient temples and stone sculptures dating primarily from the Pallava period.

        Recognised as a UNESCO World Heritage Site, the town is home to celebrated landmarks such as the Shore Temple, Pancha Rathas and ancient cave temples. Its distinctive stone architecture, traditional craftsmanship and scenic coastline make Mahabalipuram an important destination for exploring South India's architectural and cultural heritage.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536343/mahabalipuram_vbswys.png"
      />

      <TourSection
        id="mumbai"
        title="Mumbai – Discover India's Vibrant City of Dreams"
        description={`Mumbai, popularly known as the City of Dreams, is India's financial capital and one of its most vibrant metropolitan cities. Located along the Arabian Sea, it is known for its diverse culture, historic architecture, bustling streets and lively coastal atmosphere.

        The city is home to iconic landmarks such as the Gateway of India and Chhatrapati Shivaji Maharaj Terminus, a UNESCO World Heritage Site celebrated for its Victorian Gothic architecture. Other notable attractions include Marine Drive, popularly known as the Queen's Necklace, and Juhu Beach. Mumbai offers a fascinating blend of history, culture, architecture and modern urban life.`}
        image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536378/mumbai_igurwl.png"
      />

      <HighlightsInclusions />

      <div className="space-y-6">
        <ItinerarySection />
        <ExcludedServices />
        <DetailedItineraryIntro />
      </div>

    </div>
  );
}
