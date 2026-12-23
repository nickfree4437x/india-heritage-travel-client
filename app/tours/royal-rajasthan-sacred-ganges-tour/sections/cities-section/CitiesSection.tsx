
"use client";

import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";
import CitySection from "../city-section/CitySection";
import HighlightsSection from "../hightlights/HighlightsSection";

// ============================================================================
// DATA - Tour Destinations
// ============================================================================

const citiesData = [
  {
    id: "delhi",
    title: "Delhi – History, Heritage & Modern Culture",
    description:
      "Discover Delhi, a vibrant city where history, heritage, and modern life come together. Explore the charm of Old Delhi, with its colourful streets, rich traditions, historic landmarks, and diverse cultural experiences that reflect the many shades of India's heritage.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531449/delhi_gx7c7g.jpg",
    alt: "Delhi heritage landmarks and historic sites in India",
  },
  {
    id: "mandawa",
    title: "Mandawa – Timeless Heritage & Frescoed Havelis",
    description:
      "Mandawa is a charming town where walls tell stories of art and history. Explore this Rajasthani gem, known for its beautifully frescoed havelis, colourful streets, and intricate wall paintings. Every corner reflects the region's rich artistic traditions and architectural heritage, making it a living gallery of Rajasthan's cultural past.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531490/mandawa_xhmzzs.jpg",
    alt: "Mandawa frescoed havelis and Rajasthan heritage architecture",
  },
  {
    id: "bikaner",
    title: "Bikaner – Desert Heritage & Camel Culture",
    description:
      "Bikaner is a fascinating desert city in northeastern Rajasthan, known for its historic forts, grand palaces, and rich cultural heritage. Often associated with its camel-breeding traditions, the city offers a glimpse into desert life through its traditional architecture, local markets, and distinctive Rajasthani culture.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531520/bikaner_feelqg.jpg",
    alt: "Bikaner historic forts and desert heritage in Rajasthan",
  },
  {
    id: "jaisalmer",
    title: "Jaisalmer – Golden City & Desert Heritage",
    description:
      "Jaisalmer, famously known as the Golden City, is a captivating destination in the heart of the Thar Desert. Discover its magnificent sandstone fort, historic havelis, and traditional streets while experiencing the region's unique desert culture. Camel rides and desert landscapes offer a memorable glimpse into the traditions and way of life of Rajasthan.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531552/jaisalmer_nakpzu.jpg",
    alt: "Jaisalmer Golden Fort and Rajasthan desert heritage",
  },
  {
    id: "jodhpur",
    title: "Jodhpur – Blue City & Royal Heritage",
    description:
      "Jodhpur, known as the Blue City, is famous for its striking blue-painted houses and the magnificent Mehrangarh Fort overlooking the old city. Explore its royal palaces, historic temples, traditional markets, and narrow streets while discovering the architectural splendour and cultural heritage of Rajasthan.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531583/jodhpur_gfctmb.jpg",
    alt: "Jodhpur Blue City and Mehrangarh Fort in Rajasthan",
  },
  {
    id: "udaipur",
    title: "Udaipur – City of Lakes & Royal Palaces",
    description:
      "Udaipur, often called the City of Lakes, is one of Rajasthan's most enchanting destinations, known for its royal palaces, serene lakes, vibrant markets, and scenic surroundings. Explore the magnificent City Palace, discover historic temples and graceful havelis, and enjoy beautiful views of Lake Pichola while experiencing the city's royal heritage and timeless charm.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531613/udaipur_fssyax.jpg",
    alt: "Udaipur Lake Pichola and royal palaces in Rajasthan",
  },
  {
    id: "pushkar",
    title: "Pushkar – Sacred Lake, Temples & Spiritual Heritage",
    description:
      "Pushkar is a sacred town in Rajasthan, known for its holy lake and the famous Brahma Temple, one of the few temples dedicated to Lord Brahma. It is an important pilgrimage destination for Hindus. The annual Pushkar Camel Fair, held around Kartik Purnima, brings together camels, horses, cattle, and visitors from across the world for a vibrant celebration of Rajasthan's culture and traditions.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531643/pushkar_evve5m.jpg",
    alt: "Pushkar Lake and Brahma Temple in Rajasthan",
  },
  {
    id: "jaipur",
    title: "Jaipur – The Pink City & Royal Heritage",
    description:
      "Jaipur, famously known as the Pink City, is the capital of Rajasthan and a UNESCO World Heritage City. It is one of the state's most popular tourist destinations, renowned for its magnificent forts, royal palaces, traditional cuisine, vibrant local markets, and rich cultural heritage. The city offers a wonderful blend of history, architecture, and local experiences.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531671/jaipur_qhejax.jpg",
    alt: "Jaipur Pink City and royal heritage landmarks in Rajasthan",
  },
  {
    id: "agra",
    title: "Agra – Taj Mahal & Mughal Heritage",
    description:
      "Agra is world-famous for the magnificent Taj Mahal, a UNESCO World Heritage Site and one of the Seven Wonders of the World. Discover the romantic history behind this iconic monument while exploring the city's rich Mughal heritage, historic tombs, grand forts, and vibrant local markets.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531703/agra_ty8iiu.jpg",
    alt: "Agra Taj Mahal and Mughal heritage architecture",
  },
  {
    id: "orchha",
    title: "Orchha – Historic Palaces, Temples & Architecture",
    description:
      "Orchha is a historic town in Madhya Pradesh, known for its magnificent palaces, ancient temples, and fascinating folklore. Often associated with the legacy of Raja Ram, the town holds a special place in the region's cultural and spiritual traditions. Its riverside monuments and historic architecture offer a memorable glimpse into the royal heritage of central India.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531729/orchha_sgm2gy.jpg",
    alt: "Orchha historic palaces and temples in Madhya Pradesh",
  },
  {
    id: "khajuraho",
    title: "Khajuraho – UNESCO Temples & Stone Carvings",
    description:
      "Khajuraho is renowned for the magnificent Khajuraho Group of Monuments, a UNESCO World Heritage Site featuring remarkable Hindu and Jain temples. Admire the intricate stone carvings, detailed sculptures, and distinctive Nagara-style architecture that reflect the artistic and cultural traditions of India's medieval period.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531803/khajuraho_krx25s.jpg",
    alt: "Khajuraho UNESCO temples and historic stone carvings",
  },
  {
    id: "varanasi",
    title: "Varanasi – Spiritual Heritage & Ganga Ghats",
    description:
      "Varanasi, also known as Kashi, is one of India's most ancient and revered pilgrimage destinations. Situated on the banks of the sacred River Ganges, the city is known for its historic ghats, temples, and deep-rooted spiritual traditions. Experience the atmosphere of the Ganga Aarti and discover the religious customs, rituals, and cultural heritage that make Varanasi a unique destination.",
    image:
      "https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531835/varanasi_yahn0o.jpg",
    alt: "Varanasi Ganges ghats and spiritual heritage in India",
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function CitiesSection() {
  return (
    <div className="space-y-8 md:space-y-12">
      <WhyChooseSection />

      {citiesData.map((city) => (
        <CitySection
          key={city.id}
          id={city.id}
          title={city.title}
          description={city.description}
          image={city.image}
          alt={city.alt}
        />
      ))}

      <HighlightsSection />
    </div>
  );
}
