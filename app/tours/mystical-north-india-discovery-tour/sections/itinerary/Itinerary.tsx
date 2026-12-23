"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="py-0">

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

          {/* ================= Day 1-3 Delhi ================= */}
          
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1–3: Delhi
            </h3>

            {/* Delhi Tour Description */}
            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

              <p className="mt-2">
                Upon arrival at Delhi Airport, our representative will welcome you with a name sign and transfer you to your hotel for a comfortable stay.
              </p>

              <p className="mt-2">
                Discover Delhi's rich history, culture, and heritage through its iconic landmarks and historical attractions. Explore India Gate, Rashtrapati Bhavan, and the Parliament House while learning about the city's important role in India's history and freedom struggle.
              </p>

              <p className="mt-2">
                Explore Delhi's historical landmarks, including Gandhi Smriti and the magnificent Qutub Minar. Experience the charm of Old Delhi with a traditional rickshaw ride through its historic streets, visiting Jama Masjid, the Red Fort, and Raj Ghat. You can also discover the spiritual heritage of Gurudwara Bangla Sahib and Nizamuddin Dargah.
              </p>

            </div>

            {/* Image and Additional Information */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530292/i1_tolxzi.png"
                    alt="Historic landmarks and cultural heritage of Delhi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Continue your Delhi sightseeing with visits to Akshardham Temple, Humayun's Tomb, and the Lotus Temple. Don't miss Chandni Chowk, one of Old Delhi's most vibrant markets, known for its traditional shopping, local food, and lively streets.
                </p>

                <p className="mt-2">
                  Your sightseeing experience will be arranged according to your schedule and preferences, allowing you to explore Delhi's fascinating blend of historical heritage, spirituality, and modern city life at your own pace.
                </p>

              </div>

            </div>

            {/* Next Destination */}
            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next Stop: Mandawa
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 5.5 hours of driving (260 km) from Delhi.
              </p>
            </div>

          </div>


          {/* ================= Day 3-4: Mandawa ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3–4: Mandawa
            </h3>

            {/* Image and Description */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779610788/Screenshot-2025-06-26-151340_kcrnq0.png"
                    alt="Fresco-painted heritage havelis and traditional architecture in Mandawa, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Discover Mandawa, a historic town in Rajasthan's Shekhawati region, renowned for its beautifully fresco-painted havelis and traditional architecture. Often described as an open-air art gallery, Mandawa showcases intricate murals, colourful wall paintings, and the artistic heritage of Rajasthan.
                </p>

                <p>
                  Enjoy a heritage walk through Mandawa's historic streets, where you can admire grand merchant mansions, ornate facades, and detailed fresco artwork that reflect the town's rich cultural and architectural history.
                </p>

              </div>

            </div>

            {/* Next Destination */}
            <div>
              <p className="font-semibold text-[14px]">
                Next Stop: Jaipur
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 3 hours' drive (175 km) from Mandawa.
              </p>
            </div>

          </div>

          {/* ================= Day 4-6 Jaipur ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 4–6: Jaipur
            </h3>

            {/* Jaipur Introduction */}
            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Jaipur, popularly known as the Pink City of India and the capital of Rajasthan. Renowned for its royal heritage, magnificent forts, and historic palaces, Jaipur is one of the most fascinating sightseeing destinations in North India. Explore iconic landmarks such as Hawa Mahal and Jal Mahal while experiencing the city's rich cultural traditions and architectural beauty.
            </p>

            {/* Image and Additional Information */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530452/i3_kjoqzx.png"
                    alt="Amber Fort and royal heritage architecture in Jaipur, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Explore the magnificent Amber Fort, known for its impressive Rajput architecture and grand courtyards. Discover Jantar Mantar, an 18th-century astronomical observatory and UNESCO World Heritage Site, showcasing India's remarkable scientific heritage.
                </p>

                <p className="mt-2">
                  You can also visit the beautiful Birla Temple and explore Jaipur's vibrant traditional markets, including Johari Bazaar, Bapu Bazaar, and Choti Chaupar. These lively shopping areas offer a wonderful glimpse into Rajasthan's traditional crafts, jewellery, textiles, and local culture.
                </p>

              </div>

            </div>

            {/* Next Destination */}
            <div>
              <p className="font-semibold text-[14px]">
                Next Stop: Agra
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 4.5 hours of driving (240 km) from Jaipur to the historic city of Agra.
              </p>
            </div>

          </div>

          {/* ================= Day 6 Delhi ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6–7: Agra
            </h3>

            {/* Agra Introduction */}
            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Agra, a historic city on the banks of the Yamuna River, renowned for the iconic Taj Mahal and its magnificent Mughal heritage. Admire the beauty of this world-famous monument and enjoy memorable views of the Taj Mahal during sunset.
            </p>

            {/* Image and Additional Information */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530492/i4_qtbyda.png"
                    alt="Taj Mahal and Mughal heritage architecture in Agra, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Explore the magnificent Agra Fort, a UNESCO World Heritage Site showcasing the grandeur of Mughal architecture and history. You can also plan an early morning visit to the Taj Mahal to witness its beautiful sunrise views and appreciate its remarkable architecture in the soft morning light.
                </p>

                <p className="mt-2">
                  Please note that the Taj Mahal remains closed to general visitors on Fridays, so plan your sightseeing accordingly.
                </p>

              </div>

            </div>

            {/* Next Destination */}
            <div>
              <p className="font-semibold text-[14px]">
                Next Stop: Orchha
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 5 hours of driving (255 km) from Agra to Orchha.
              </p>
            </div>

          </div>

          {/* ================= Day 7-8 Orchha ================= */}   
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 7–8: Orchha
            </h3>

            {/* Orchha Introduction */}
            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Discover Orchha, a historic town in Madhya Pradesh renowned for its magnificent palaces, temples, and architectural heritage. Explore the Orchha Fort complex, including Jahangir Mahal and Raja Mahal, where beautiful murals, intricate details, and a blend of Rajput and Mughal architectural influences reflect the region's royal history.
              </p>

              <p className="mt-2">
                Visit the famous Raja Ram Temple, a unique temple dedicated to Lord Rama, and experience the town's rich religious and cultural traditions.
              </p>
            </div>

            {/* Image and Additional Information */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530534/i5_uamdah.png"
                    alt="Historic palaces and royal cenotaphs along the Betwa River in Orchha, Madhya Pradesh"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  For an added adventure, you can enjoy a rafting experience on the Betwa River, subject to seasonal availability. The river offers beautiful views of Orchha's historic landscape and surrounding heritage monuments.
                </p>

                <p className="mt-2">
                  Admire the impressive row of royal Chhatris (cenotaphs) along the riverbank, creating a memorable blend of natural beauty and historical architecture. Orchha is a wonderful destination for travellers interested in Indian history, heritage, and architecture.
                </p>
              </div>

            </div>

            {/* Next Destination */}
            <div>
              <p className="font-semibold text-[14px]">
                Next Stop: Khajuraho
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 4.5 hours of driving (200 km) from Orchha to Khajuraho.
              </p>
            </div>

          </div>

          {/* ================= Day 8-9 Khajuraho ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            {/* Day Heading */}
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 8–9: Khajuraho
            </h3>

            {/* Khajuraho Introduction */}
            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                Discover Khajuraho, renowned for its UNESCO World Heritage-listed group of temples, intricate stone carvings, and remarkable architectural heritage. Explore its historic Hindu and Jain temples, celebrated for their artistic sculptures and distinctive Nagara-style architecture.
              </p>
            </div>

            {/* Image and Additional Information */}
            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530567/i6_qck9sy.jpg"
                    alt="Intricate stone sculptures and Nagara-style architecture of Khajuraho temples, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">

                <p>
                  Admire the temples' distinctive Nagara-style architecture, detailed stone carvings, and beautifully crafted sculptures depicting religious, cultural, and everyday life. The Western Group of Temples is particularly renowned for its remarkable artistic heritage.
                </p>

                <p className="mt-2">
                  In the evening, you can also experience the Light and Sound Show at the Western Group of Temples, subject to its operating schedule. The presentation brings Khajuraho's fascinating history, architecture, and cultural traditions to life.
                </p>

              </div>

            </div>

            {/* Next Destination */}
            <div>
              <p className="font-semibold text-[14px]">
                Next Stop: Varanasi
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Continue your journey to the spiritual city of Varanasi by air, subject to flight availability and schedule.
              </p>
            </div>

          </div>

          {/* ================= Day 9-11 Varanasi ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 9–11: Varanasi
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                Discover Varanasi, one of the world's oldest continuously inhabited cities and an important centre of spirituality and pilgrimage in India. A visit to this sacred city is incomplete without exploring its famous Ganga Ghats, where centuries-old traditions and religious rituals continue along the River Ganges.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530600/i7_jeifrx.jpg"
                    alt="Varanasi Ganga Ghats and spiritual heritage along the River Ganges, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Begin your day with a peaceful boat ride along the Ganges Ghats and witness the morning rituals, prayers, and daily life along the river. In the evening, experience the world-famous Ganga Aarti, a beautiful spiritual ceremony featuring traditional prayers and rituals performed on the riverbanks.
                </p>
                <p className="mt-2">
                  Varanasi has been a significant centre of learning, spirituality, culture, and pilgrimage for centuries. Explore its ancient traditions, sacred atmosphere, and timeless heritage that make the city a memorable part of your North India journey.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next Stop: Delhi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Continue your journey to Delhi by air, subject to flight availability and schedule. Explore the capital's vibrant atmosphere before bringing your North India discovery tour to a close.
              </p>
            </div>

          </div>

           {/* ================= Day 11 Delhi ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 11: Delhi
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                After returning to Delhi, you can choose to relax at your hotel and prepare for your departure the following day. Alternatively, if you have time and feel like exploring more, enjoy another glimpse of the capital's vibrant culture and heritage.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530636/i8_ww7jgk.jpg"
                    alt="Old Delhi markets, historic streets and cultural landmarks in Delhi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore the lively markets of Old Delhi, including the famous Chandni Chowk, traditional textile shops, the historic book market, and the aromatic Spice Market. These bustling streets offer a glimpse into Delhi's local shopping culture and everyday life.
                </p>
                <p className="mt-2">
                  You can also explore nearby heritage and religious landmarks such as Fatehpuri Mosque, Sis Ganj Gurudwara, the Jain Temple, and Gurudwara Bangla Sahib. Enjoy these optional experiences at your own pace, depending on your interests and available time.
                </p>
              </div>
            </div>

          </div>

          {/* ================= Day 12 ================= */}  
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 12: Farewell and Departure
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779530663/i9_qsogqs.jpg"
                    alt="Airport transfer at the end of a North India discovery tour"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                After an unforgettable journey through North India's historic cities, royal heritage, cultural landmarks, and spiritual destinations, it's time to say farewell to India. Your dedicated driver will transfer you to the airport according to your flight schedule, ensuring a comfortable end to your journey.
                <br />
                <br />
                We wish you a safe and pleasant journey home. Thank you for exploring India with us!
              </p>

            </div>
          </div>
        </div>

      </div>

    </section>
  );
}