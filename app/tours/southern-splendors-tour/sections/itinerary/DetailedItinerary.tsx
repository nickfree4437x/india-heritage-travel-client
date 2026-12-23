"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="py-6">

      {/* 🔥 SAME WIDTH AS CITY SECTION */}
      <div className="max-w-5xl mx-auto">

        {/* 🔹 Heading */}
        <h2 className="text-[16px] sm:text-[20px] md:text-[24px]
            font-semibold
            text-center
            mb-2 sm:mb-2
            text-[#2c2c2c]
            tracking-wide">
          Detailed Itinerary
        </h2>

        <div className="space-y-12">

          {/* ================= Day 1-3: Mumbai ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1–3: Mumbai
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537248/i1_ooyqi1.png"
                    alt="Gateway of India and Mumbai waterfront"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Immerse yourself in the vibrant atmosphere of Mumbai, India's bustling
                  financial capital. Visit the iconic Gateway of India, one of the
                  city's most famous landmarks, followed by the magnificent Taj Mahal
                  Palace Hotel. Continue to Chhatrapati Shivaji Maharaj Terminus
                  (Victoria Terminus), a UNESCO World Heritage Site renowned for its
                  impressive Victorian Gothic architecture. You can also explore
                  Mani Bhavan, Haji Ali Dargah, and a Jain temple. For a different
                  perspective of the city, you may also visit Dharavi, known for its
                  vibrant community life and its appearance in the Oscar-winning film
                  "Slumdog Millionaire".
                </p>
              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div className="pt-2">
              <p className="font-semibold text-[14px]">Next stop: Cochin</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 2-hour flight from Mumbai.
              </p>
            </div>

          </div>

          {/* ================= Day 3-5: Cochin ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3–5: Cochin
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Upon arrival at Cochin International Airport, our team will warmly
              welcome you with a name signboard and assist you with a smooth transfer.
              If you arrive early, you can choose to relax at your hotel or explore
              the historic city of Kochi with a local sightseeing tour.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537285/i2_j0u0eo.png"
                    alt="St. Francis Church and historic architecture in Fort Kochi"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Begin your sightseeing with St. Francis Church, one of the
                  historic landmarks of Kochi. Continue to the Paradesi Synagogue
                  in Mattancherry, an important heritage site known for its
                  historical and cultural significance.
                </p>

                <p>
                  Next, visit Mattancherry Palace, popularly known as the Dutch
                  Palace, which reflects the region's rich colonial history.
                  After exploring Kochi's fascinating heritage, enjoy an
                  overnight stay at your hotel.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Alleppey</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 1-hour and 20-minute drive, covering 55 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 5-6: Alleppey ================= */}          
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 5–6: Alleppey
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Arrive in Alleppey around noon and check in to a beautiful,
              traditionally designed houseboat. Get ready to experience the
              peaceful charm of Kerala's famous backwaters.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537318/i3_yr3krk.webp"
                    alt="Traditional Kerala houseboat cruising through Alleppey backwaters"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Enjoy a relaxing houseboat cruise across Vembanad Lake,
                  one of the most beautiful experiences of a Kerala backwaters
                  tour. Glide through peaceful waterways surrounded by lush
                  greenery and scenic landscapes.
                </p>

                <p className="mt-2">
                  As you cruise along narrow canals and stretches of water,
                  observe the everyday lives of local fishing communities,
                  women carrying out their daily activities, and children
                  enjoying the waterways. Take in the beautiful village
                  scenery and discover the charm of life along Kerala's
                  backwaters.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Thekkady</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A scenic drive of approximately 3 hours and 30 minutes,
                covering 140 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 6-8: Thekkady================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6–8: Thekkady
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Begin your morning with a guided jungle hike in Periyar National
                Park, followed by an exciting bamboo rafting experience on
                Periyar Lake. The approximately six-hour adventure offers an
                opportunity to explore the region's natural surroundings and
                observe its diverse wildlife. You may even spot elephants during
                your jungle trek.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537355/i4_pgdqtt.webp"
                    alt="Periyar National Park and surrounding forest landscape in Thekkady"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Explore Thekkady's fragrant spice markets and plantations,
                  where cardamom, cinnamon, pepper, and coffee are grown.
                  Discover the region's rich spice-growing heritage and
                  experience the distinctive aromas of Kerala's plantations.
                </p>

                <p className="mt-2">
                  In the evening, enjoy a traditional Kathakali dance
                  performance, a celebrated form of classical dance-drama
                  from Kerala known for its expressive movements,
                  elaborate costumes, and storytelling.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Munnar</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 3-hour drive, covering 90 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 8-10: Munnar ================= */}        
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 8–10: Munnar
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                As you travel towards Munnar, enjoy the breathtaking views of
                its rolling hills and extensive tea plantations. After arriving,
                you can attend a Kalaripayattu performance, showcasing Kerala's
                traditional martial art known for its dynamic movements and
                rich cultural heritage.
              </p>

              <p className="mt-2">
                The following morning, set out on a guided trekking experience
                covering approximately 9 kilometres over three hours. Explore
                Munnar's scenic grasslands, tea plantations, and rocky landscapes
                along the way.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537476/i5_perjuy.webp"
                    alt="Tea plantations and green hills in Munnar, Kerala"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Visit the Munnar Tea Museum to discover the history and
                  heritage of tea cultivation in the region and learn about
                  its traditional tea-making processes.
                </p>

                <p className="mt-2">
                  Continue to Pothamedu Viewpoint, a beautiful spot offering
                  panoramic views of Munnar's valleys and surrounding hills.
                  You can also explore the Muthirapuzha River and visit
                  Idukki Dam to enjoy the impressive scenery of the region.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Mumbai</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 2-hour flight to Mumbai.
              </p>
            </div>

          </div>

          {/* ================= Day 8-10: Ooty ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 10–12: Ooty
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537520/i6_hgcft1.webp"
                    alt="Scenic Nilgiri Hills and green landscapes in Ooty, Tamil Nadu"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Discover Ooty, a picturesque hill station nestled in the
                  Nilgiri Hills of Tamil Nadu. Explore the region's rich tribal
                  heritage by visiting a local museum showcasing the traditional
                  culture and history of the Nilgiri communities.
                </p>

                <p className="mt-2">
                  Enjoy Ooty's lush gardens and diverse natural landscapes.
                  You can also visit a Toda Mund, a traditional Toda village,
                  to learn more about the indigenous Toda community and its
                  unique cultural heritage. Another interesting attraction
                  is a fossilized tree trunk believed to be around 20 million
                  years old.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Mysore</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 3-hour drive, covering 125 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 12-14 Mysore ================= */}        
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 12–14: Mysore
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537561/i7_cscwav.webp"
                    alt="Mysore Palace showcasing royal heritage and architecture in Karnataka"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Discover the historic city of Mysore, renowned for its royal
                  heritage, magnificent palaces, and rich cultural traditions.
                  Visit the iconic Mysore Palace, one of Karnataka's most
                  celebrated architectural landmarks, and admire its impressive
                  royal interiors and design.
                </p>

                <p className="mt-2">
                  Continue exploring the scenic Chamundi Hills and visit the
                  revered Sri Chamundeshwari Temple. You can also enjoy the
                  beautiful Brindavan Gardens and explore local markets for
                  traditional sandalwood handicrafts, spices, and incense sticks.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Hassan</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 2-hour and 30-minute drive, covering 125 kilometres.
              </p>
            </div>

          </div>
  
          {/* ================= Day 14-15: Hassan ================= */}               
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 14–15: Hassan
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537597/i8_u7yq7q.webp"
                    alt="Historic Hoysala temple architecture in Hassan, Karnataka"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Explore the historic city of Hassan in Karnataka, renowned
                  for its rich cultural heritage and remarkable monuments
                  from the Hoysala period (11th–13th century). Discover the
                  region's architectural legacy through its beautifully
                  crafted temples and historic landmarks.
                </p>

                <p className="mt-2">
                  Visit Gorur Dam on the Hemavathi River and explore the
                  historic Nageshwara Temple and Chennakeshava Temple.
                  You can also visit Shettihalli Church, a fascinating
                  historic structure associated with the Hemavathi River.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Hampi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 6-hour drive, covering 330 kilometres from Hassan.
              </p>
            </div>

          </div>

          {/* ================= Day 15-18: Hampi ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 15–18: Hampi
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537633/i9_wvcnna.webp"
                    alt="Ancient Vijayanagara ruins and stone monuments in Hampi, Karnataka"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Discover the magnificent ruins of Hampi, a UNESCO World
                  Heritage Site and the historic capital of the Vijayanagara
                  Empire. Admire its remarkable stone architecture, intricate
                  carvings, and ancient monuments. Explore famous attractions
                  such as the Zenana Enclosure and experience the fascinating
                  history of this remarkable heritage destination.
                </p>

                <p className="mt-2">
                  Explore Hampi's scenic surroundings, including lush palm
                  groves, banana plantations, and paddy fields. Continue your
                  heritage journey with visits to renowned temples, including
                  the Vittala Temple, Virupaksha Temple, and Achyutaraya Temple,
                  each reflecting the region's remarkable architectural and
                  cultural legacy.
                </p>

              </div>

            </div>

            {/* NEXT DESTINATION */}
            <div>
              <p className="font-semibold text-[14px]">Next stop: Mumbai</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately a 2-hour flight from Hampi.
              </p>
            </div>

          </div>
  
          {/* ================= Day 18: Mumbai ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 18: Mumbai
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779537668/i10_xsbphm.webp"
                    alt="Gateway of India and historic waterfront in Mumbai, Maharashtra"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Return to Mumbai and continue exploring the city's remarkable
                  heritage and cultural landmarks. Visit the magnificent
                  Taj Mahal Palace Hotel and Chhatrapati Shivaji Maharaj Terminus
                  (Victoria Terminus), a UNESCO World Heritage Site celebrated
                  for its impressive Victorian Gothic architecture.
                </p>

                <p className="mt-2">
                  You can also explore Mani Bhavan, visit the iconic Haji Ali
                  Dargah, and discover local Jain temple architecture.
                  For a different perspective of Mumbai, consider visiting
                  Dharavi, a vibrant neighbourhood that gained international
                  recognition through the Oscar-winning film
                  "Slumdog Millionaire".
                </p>

              </div>

            </div>

          </div>
      
          {/* ================= Day 19: Farewell and Departure ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 19: Farewell and Departure
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                    alt="Airport departure after a memorable South India heritage journey"
                    fill
                    sizes="(max-width: 768px) 100vw, 425px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                As your memorable journey through South India comes to an end,
                take home wonderful memories of India's rich heritage, culture,
                and beautiful landscapes. Your dedicated driver will ensure
                a comfortable transfer to the airport in accordance with
                your flight schedule.

                <br /><br />

                We hope you had an unforgettable experience exploring India.
                Wishing you a safe and pleasant journey home!
              </p>

            </div>

          </div>
        </div>

        </div>
    </section>
  );
}