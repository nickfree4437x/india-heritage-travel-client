"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="py-4">

      {/* 🔥 SAME WIDTH AS CITY SECTION */}
      <div className="max-w-5xl mx-auto">

        {/* 🔹 Heading */}
        <h2 className=" text-[16px] sm:text-[20px] md:text-[24px]
            font-semibold
            text-center
            mb-2 sm:mb-2
            text-[#2c2c2c]
            tracking-wide">
          Detailed Itinerary
        </h2>
        <div className="space-y-12">

          {/* ================= Day 1-3 Delhi ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1–3: Delhi
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                Arrive at Delhi Airport, where our representative will welcome you with a name sign and transfer you to your hotel for a comfortable stay.
              </p>

              <p className="mt-2">
                During your stay, explore Delhi's rich history, political heritage, and spiritual traditions. Discover iconic landmarks such as India Gate, Rashtrapati Bhavan, and Parliament House while learning about the city's important role in India's freedom struggle.
              </p>

              <p className="mt-2">
                Experience Delhi sightseeing through historic attractions such as Gandhi Smriti and Qutub Minar. Discover the charm of Old Delhi with a traditional rickshaw ride through its historic streets, visiting Jama Masjid, Red Fort, and Raj Ghat. You can also explore Gurudwara Bangla Sahib, Nizamuddin Dargah, Akshardham Temple, Humayun's Tomb, and Lotus Temple. Complete your Old Delhi experience with a visit to the lively Chandni Chowk market.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531926/delhi_muhygz.jpg"
                    alt="Historic landmarks and heritage architecture in Delhi"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Enjoy a personalised Delhi sightseeing experience, with the flexibility to explore the city's historical landmarks and modern attractions according to your schedule and interests.
                </p>

                <p className="mt-6">
                  Your sightseeing plans can be adjusted to suit your preferences, allowing you to discover Delhi at your own pace.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">Next stop: Mandawa</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5.5-hour drive covering approximately 260 km from Delhi.
              </p>
            </div>

          </div>

          {/* ================= Day 3-5: Mandawa ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3–5: Mandawa
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531962/mandawa_xptybe.jpg"
                    alt="Fresco-painted havelis and traditional heritage architecture in Mandawa, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Discover Mandawa, a charming town in Rajasthan's Shekhawati region, renowned for its beautifully decorated havelis and vibrant fresco paintings. Often described as an open-air art gallery, Mandawa offers a glimpse into the region's rich artistic traditions, rural life, and architectural heritage.
                </p>

                <p>
                  Enjoy a Mandawa heritage walk through its historic streets and admire the intricately painted havelis, grand mansions, and traditional architecture that reflect the town's cultural legacy and connections to historic trading routes.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Bikaner</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 3.5-hour drive covering approximately 200 km from Mandawa.
              </p>
            </div>

          </div>

          {/* ================= Day 5-6: Bikaner ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 5–6: Bikaner
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Explore Bikaner, famously known as Camel Country, a historic desert city in Rajasthan that once served as an important stop along ancient caravan routes. Its Old Town, surrounded by massive walls, reflects the city's rich heritage and the architectural influences of Rajput, Mughal, and British periods.
              </p>

              <p className="mt-2">
                Discover the magnificent Junagarh Fort, renowned for its impressive architecture and history. Visit the beautiful Rampuria Haveli, known for its intricate red sandstone architecture, and explore the National Research Centre on Camel, located approximately 8 km from the city.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779531996/bikaner_glgyle.jpg"
                    alt="Junagarh Fort and historic architecture in Bikaner, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Another notable attraction is Karni Mata Temple in Deshnok, popularly known as the Rat Temple. Dedicated to Karni Mata, who is revered by devotees as an incarnation of Goddess Durga, the temple is an important religious site in Rajasthan.
                </p>

                <p className="mt-4">
                  Complete your Bikaner sightseeing experience with a stroll through Kote Gate Market, where you can discover traditional shops, local crafts, and historic architecture.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Jaisalmer</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5-hour drive covering approximately 220 km from Bikaner to the Golden City of Jaisalmer.
              </p>
            </div>

          </div>

          {/* ================= Day 6-8: Jaisalmer ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6–8: Jaisalmer
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Jaisalmer, famously known as the Golden City of Rajasthan, celebrated for its golden sandstone architecture and beautiful Thar Desert landscapes. Explore the magnificent Jaisalmer Fort, a living fort where historic architecture and everyday local life come together.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532034/jaisalmer_zbptft.png"
                    alt="Golden sandstone architecture and Thar Desert landscapes in Jaisalmer, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  During your Jaisalmer sightseeing tour, visit the Bara Bagh Cenotaphs, Gadisar Lake, and the beautifully carved Patwon Ki Haveli. Later, head into the Thar Desert to enjoy a memorable camel ride across the golden sand dunes.
                </p>

                <p className="mt-4">
                  Experience an unforgettable desert evening at an outdoor camp, with a bonfire, traditional Marwari music, and Rajasthani folk dance performances under the starry night sky.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Jodhpur</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 4.5-hour drive covering approximately 285 km from Jaisalmer to Jodhpur.
              </p>
            </div>

          </div>

          {/* ================= Day 8-9: Jodhpur ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 8–9: Jodhpur
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Explore Jodhpur, famously known as the Blue City of Rajasthan, renowned for its blue-painted houses, magnificent Mehrangarh Fort, and royal heritage. Standing majestically on a hill overlooking the old city, Mehrangarh Fort offers a remarkable glimpse into Rajasthan's royal history and architecture.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532068/jodhpur_fqs6pg.jpg"
                    alt="Blue-painted houses and Mehrangarh Fort overlooking Jodhpur, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Begin your Jodhpur sightseeing experience with a guided heritage walk through the Blue City's historic streets. Explore the Clock Tower and the lively Sardar Market, known for its traditional shops, local handicrafts, and aromatic spices.
                </p>

                <p className="mt-4">
                  Depending on your schedule and interests, you can also visit Bishnoi Village, Umaid Bhawan Palace, Jaswant Thada, or Mandore Garden to discover more of Jodhpur's cultural and royal heritage.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Udaipur</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5-hour drive covering approximately 250 km from Jodhpur to Udaipur.
              </p>
            </div>

          </div>

          {/* ================= Day 9-11: Udaipur ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 9–11: Udaipur
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532117/udaipur_vdouwe.png"
                    alt="Lake Pichola and royal palaces in Udaipur, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Discover Udaipur, famously known as the City of Lakes, celebrated for its beautiful lakes, royal palaces, and romantic atmosphere. The city offers a memorable glimpse into Rajasthan's royal heritage and architectural beauty.
                </p>

                <p className="mt-4">
                  During your Udaipur sightseeing tour, enjoy a scenic boat ride on Lake Pichola, with beautiful views of the City Palace and Jag Mandir, also known as the Lake Garden Palace. You can also explore Saheliyon Ki Bari, Shilpgram, and the historic Jagdish Temple.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Pushkar</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5-hour drive covering approximately 250 km from Udaipur to Pushkar.
              </p>
            </div>

          </div>

          {/* ================= Day 11-12: Pushkar ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 11–12: Pushkar
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Pushkar, one of Rajasthan's most sacred pilgrimage destinations, known for its spiritual atmosphere, ancient temples, and rich cultural traditions. Visit the famous Brahma Temple, an important place of worship that attracts devotees and visitors from across India and beyond.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532177/pushkar_ocaweh.png"
                    alt="Pushkar Lake and historic bathing ghats in Pushkar, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore the sacred Pushkar Lake, surrounded by historic ghats and temples. You can also visit the hilltop Savitri Temple, where a climb or ropeway ride offers panoramic views of Pushkar Lake and the surrounding landscape.
                </p>

                <p className="mt-4">
                  Spend time exploring Pushkar's historic ghats and spiritual landmarks while experiencing the town's peaceful atmosphere and religious traditions.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Jaipur</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 3-hour drive covering approximately 150 km from Pushkar to Jaipur.
              </p>
            </div>

          </div>

          {/* ================= Day 12-14: Jaipur ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 12–14: Jaipur
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Jaipur, famously known as the Pink City and the capital of Rajasthan. Explore its magnificent royal heritage through iconic landmarks such as Hawa Mahal, also known as the Palace of Winds, the grand City Palace, and the beautiful Jal Mahal overlooking Man Sagar Lake.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532217/jaipur_r8eymf.png"
                    alt="Historic forts, Hawa Mahal and royal architecture in Jaipur, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Experience Jaipur sightseeing with a visit to the magnificent Amber Fort, known for its impressive architecture and royal history, followed by the beautiful Birla Temple.
                </p>

                <p className="mt-4">
                  Explore Jaipur's vibrant local markets, including Johari Bazaar and Bapu Bazaar, where you can discover traditional jewellery, textiles, handicrafts, and colourful Rajasthani souvenirs.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Agra</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 4.5-hour drive covering approximately 240 km from Jaipur to Agra.
              </p>
            </div>

          </div>

          {/* ================= Day 14-15: Agra ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 14–15: Agra
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Agra, home to the magnificent Taj Mahal and a remarkable destination for exploring India's rich Mughal heritage. Known for its timeless architecture and romantic history, Agra offers a memorable journey through India's royal past.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532273/agra_deoidu.png"
                    alt="Taj Mahal and historic Mughal architecture in Agra, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Enjoy a beautiful sunset view of the Taj Mahal from across the Yamuna River. If time permits, explore the magnificent Agra Fort on the same day. Alternatively, plan an early morning visit to witness the Taj Mahal at sunrise and admire its remarkable architecture in the soft morning light.
                </p>

                <p className="mt-4">
                  Please note that the Taj Mahal is closed to visitors on Fridays, so plan your sightseeing accordingly.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Orchha</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 4–5-hour drive covering approximately 253 km from Agra to Orchha.
              </p>
            </div>

          </div>

          {/* ================= Day 15-16: Orchha ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 15–16: Orchha
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Orchha, a historic town in Madhya Pradesh renowned for its magnificent palaces, ancient temples, and Bundela heritage. Explore the impressive Jahangir Mahal, Raja Mahal, Lakshmi Narayan Temple, and the famous Ram Raja Temple. Visit the riverside Orchha Chhatris, a group of royal cenotaphs built in memory of the Bundela rulers and their family members along the Betwa River.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532314/orchha_mavmyj.jpg"
                    alt="Historic palaces and royal cenotaphs along the Betwa River in Orchha, Madhya Pradesh"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Enjoy an exciting Betwa River rafting experience, with the route starting from Kanchan Ghat and ending at Shiva Ghat, subject to local operating conditions and availability.
                </p>

                <p className="mt-4">
                  As you travel along the river, admire the beautiful Orchha Chhatris and surrounding historic architecture, creating a memorable combination of adventure and heritage.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Khajuraho</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 4.5-hour drive covering approximately 200 km from Orchha to Khajuraho.
              </p>
            </div>

          </div>

          {/* ================= Day 16-17: Khajuraho ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 16–17: Khajuraho
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Khajuraho, renowned for its magnificent Group of Monuments, a UNESCO World Heritage Site celebrated for its remarkable temple architecture and intricate stone carvings. These historic Hindu and Jain temples showcase India's rich artistic, cultural, and religious heritage.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532345/khajuraho_sepbtl.jpg"
                    alt="Intricate stone carvings and Nagara-style temple architecture in Khajuraho, Madhya Pradesh"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  The Khajuraho temples are famous for their distinctive Nagara-style architecture, detailed sculptures, and intricate carvings, including their celebrated erotic sculptures. In the evening, you can enjoy the Light and Sound Show at the Western Group of Temples, which presents the history and cultural significance of these remarkable monuments.
                </p>

                <p className="mt-4">
                  The show brings the history of Khajuraho to life, offering insights into the temples' origins, artistic traditions, and religious heritage.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Varanasi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Continue your journey with a flight to the spiritual city of Varanasi. Flight duration and availability depend on the operating schedule.
              </p>
            </div>

          </div>


          {/* ================= Day 17-19: Varanasi ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 17–19: Varanasi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Varanasi, also known as Kashi, one of India's most ancient and revered pilgrimage destinations. Situated along the sacred River Ganges, the city is renowned for its historic ghats, ancient temples, spiritual traditions, and rich cultural heritage.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532383/varanasi_fs6c1e.png"
                    alt="Sacred Ganga Ghats and riverside heritage in Varanasi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Begin your day with an early morning boat ride along the River Ganges, offering beautiful views of the historic Ganga Ghats and the morning rituals of prayer and worship. In the evening, experience the magnificent Ganga Aarti, a memorable spiritual ceremony celebrated along the riverbanks.
                </p>

                <p className="mt-4">
                  Explore Varanasi's rich history as an important centre of learning, spirituality, culture, and pilgrimage. Discover the traditions and sacred atmosphere that make this ancient city a unique destination in India.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Delhi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Take a flight back to Delhi, where you can explore the vibrant capital before concluding your journey. Flight duration and availability depend on the operating schedule.
              </p>
            </div>

          </div>


          {/* ================= Day 19: Delhi ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 19: Delhi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Return to Delhi, where you can relax at your hotel and prepare for your departure the following day. Alternatively, if you wish to explore more of the capital, discover its vibrant local markets, including Chandni Chowk, the traditional textile and wholesale markets, the famous book market, and the bustling spice market.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779532426/delhi2_daljj6.jpg"
                    alt="Historic streets, traditional markets and cultural heritage of Delhi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  If you are interested in Delhi's religious and architectural heritage, you can also visit Fatehpuri Masjid, Gurudwara Sis Ganj Sahib, the historic Jain Temple, and other notable places of worship around the city.
                </p>

                <p className="mt-4">
                  Enjoy your remaining time in Delhi at your own pace, choosing experiences according to your interests and preferences.
                </p>
              </div>

            </div>

          </div>


          {/* ================= Day 20 ================= */}       
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 20: Farewell and Departure
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                    alt="Airport transfer for departure after a Rajasthan and Varanasi tour"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  As your Rajasthan and Varanasi tour comes to an end, your dedicated driver will transfer you to Delhi Airport according to your flight schedule. Take home wonderful memories of India's royal heritage, historic landmarks, and spiritual experiences. We wish you a safe and pleasant journey home!
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}