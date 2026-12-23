"use client";

import CitySection from "./CitySection";
import WhyChooseSection from "@/src/tours/why-choose/WhyChooseSection";

export default function DelhiSection() {
  return (
    <section>

     <WhyChooseSection/>

      <div className="space-y-12">

        <CitySection
          id="delhi"
          title="Delhi – History, Heritage & Culture"
          description="Discover Delhi, a vibrant city where history, heritage, and modern life come together. Explore the charm of Old Delhi, with its colourful streets, rich traditions, historic landmarks, and diverse cultural experiences that reflect the many shades of India's heritage."
          image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1782217858/delhi_sqy38u.jpg"
          alt="Historic landmarks and architecture in Delhi, India"
        />

        <CitySection
          id="agra"
          title="Agra – Taj Mahal, Mughal Heritage & History"
          description="Agra is world-famous for the magnificent Taj Mahal, a UNESCO World Heritage Site and one of the Seven Wonders of the World. Discover the romantic history behind this iconic monument while exploring the city's rich Mughal heritage, historic tombs, grand forts, and vibrant local markets."
          image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779524723/agra_qqj0nn.jpg"
          alt="Taj Mahal and Mughal architecture in Agra, India"
        />

        <CitySection
          id="jaipur"
          title="Jaipur – Pink City, Forts & Royal Heritage"
          description="Jaipur, famously known as the Pink City, is the capital of Rajasthan and a UNESCO World Heritage City. It is one of the state's most popular tourist destinations, renowned for its magnificent forts, royal palaces, vibrant local markets, traditional cuisine, and rich cultural heritage. The city offers a wonderful blend of history, architecture, and local experiences."
          image="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1782223631/jaipur_atv1ee.jpg"
          alt="Amber Fort and royal architecture in Jaipur, Rajasthan"
        />

      </div>

    </section>
  );
}