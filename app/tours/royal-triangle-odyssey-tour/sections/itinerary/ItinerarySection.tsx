
"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="md:py-8 py-0">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[16px] sm:text-[20px] md:text-[24px] font-semibold text-center mb-2 text-[#2c2c2c] tracking-wide">
          Detailed Itinerary
        </h2>

        <div className="space-y-12">

          {/* Day 1–3: Delhi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1–3: Delhi
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
              <p>
                Upon arrival at Delhi Airport, our representative will welcome
                you with a name board and escort you to your hotel for a
                comfortable stay.
              </p>

              <p className="mt-2">
                Discover Delhi's rich history, political landmarks and spiritual
                heritage. Explore iconic attractions such as India Gate,
                Rashtrapati Bhavan and Parliament House, and learn about the
                city's important role in India's freedom movement.
              </p>

              <p className="mt-2">
                Explore Gandhi Smriti and the historic Qutub Minar. Experience
                the charm of Old Delhi with a traditional rickshaw ride and
                discover landmarks such as Jama Masjid, the Red Fort and Raj
                Ghat. You can also visit Gurudwara Bangla Sahib and
                Nizamuddin Dargah.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535589/i1_jbiaos.png"
                    alt="Historic landmarks and heritage architecture in Delhi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Continue exploring Delhi's cultural and architectural
                  treasures at Akshardham Temple, Humayun's Tomb and the Lotus
                  Temple. You can also enjoy shopping and local experiences in
                  the lively Chandni Chowk market.
                </p>

                <p className="mt-6">
                  Your sightseeing schedule can be arranged according to your
                  preferences and available time, allowing you to experience
                  Delhi's fascinating blend of historic heritage and modern
                  city life.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">Next stop: Mandawa</p>
              <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
                Approximately 5.5 hours by road (260 km) from Delhi.
              </p>
            </div>
          </div>

          {/* Day 3–4: Mandawa */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3–4: Mandawa
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535631/i2_m8f3na.png"
                    alt="Fresco-painted havelis and heritage architecture in Mandawa, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Discover Mandawa, a historic town in Rajasthan's Shekhawati
                  region, known for its traditional architecture and beautifully
                  painted havelis. Often described as an open-air art gallery,
                  Mandawa offers a glimpse into the region's rich artistic and
                  cultural heritage.
                </p>

                <p>
                  Enjoy a heritage walk through the town's historic streets and
                  admire the intricate fresco paintings and grand mansions that
                  reflect its prosperous trading past.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Jaipur</p>
              <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
                Approximately 3 hours by road (175 km) from Mandawa.
              </p>
            </div>
          </div>

          {/* Day 4–6: Jaipur */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 4–6: Jaipur
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
              Explore Jaipur, the famous Pink City of Rajasthan, known for its
              royal heritage, magnificent palaces, historic forts and vibrant
              markets. Discover iconic landmarks such as Hawa Mahal and Jal
              Mahal while experiencing the city's distinctive architecture and
              culture.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535681/i3_wm8plo.png"
                    alt="Amber Fort and historic royal architecture in Jaipur, Rajasthan"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Visit Jantar Mantar, the historic astronomical observatory,
                  and discover the magnificent Amber Fort, celebrated for its
                  impressive architecture and royal history. You can also visit
                  the beautiful Birla Temple.
                </p>

                <p>
                  Explore Jaipur's colourful shopping districts, including
                  Johari Bazaar and Bapu Bazaar, where you can discover
                  traditional jewellery, textiles, handicrafts and local
                  souvenirs.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Agra</p>
              <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
                Approximately 4.5 hours by road (240 km) from Jaipur.
              </p>
            </div>
          </div>

          {/* Day 6–7: Agra */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6–7: Agra
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
              Located on the banks of the Yamuna River, Agra is renowned for
              its Mughal heritage and magnificent monuments. Discover the
              timeless beauty of the Taj Mahal and enjoy its beautiful views
              during sunset from a suitable riverside viewpoint. If time
              permits, you can also explore the historic Agra Fort.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535719/i4_yma8og.jpg"
                    alt="Taj Mahal and Mughal heritage architecture in Agra, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Consider an early morning visit to the Taj Mahal to admire
                  the monument in the soft morning light and experience one of
                  India's most iconic heritage landmarks.
                </p>

                <p>
                  Please note that the Taj Mahal remains closed to visitors on
                  Fridays. Plan your sightseeing schedule accordingly.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Varanasi</p>
              <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
                Continue your journey with a flight from Agra to Varanasi,
                subject to the available flight schedule.
              </p>
            </div>
          </div>

          {/* Day 7–9: Varanasi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 7–9: Varanasi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
              Discover Varanasi, one of India's most significant spiritual and
              pilgrimage destinations. Also known as Kashi, this ancient city
              is celebrated for its sacred Ganges River, historic temples,
              traditional rituals and vibrant riverfront ghats.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535755/i5_y7qeij.png"
                    alt="Ganga Ghats and riverside heritage of Varanasi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Begin your day with a boat ride along the Ganges, where you
                  can observe the morning rituals and prayers taking place at
                  the famous riverfront ghats.
                </p>

                <p>
                  In the evening, experience the atmosphere of the Ganga Aarti,
                  a memorable spiritual ceremony performed along the river.
                  Discover Varanasi's longstanding traditions, cultural
                  heritage and importance as a centre of learning and
                  pilgrimage.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Delhi</p>
              <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
                Return to Delhi by flight, subject to the available flight
                schedule.
              </p>
            </div>
          </div>

          {/* Day 9: Delhi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 9: Delhi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
              After returning to Delhi, you can relax at your hotel and prepare
              for your departure. Alternatively, if time permits, explore more
              of the capital's famous markets and cultural landmarks.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779535795/i6_isktao.jpg"
                    alt="Historic markets and cultural heritage in Old Delhi"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                <p>
                  Explore the lively Chandni Chowk Market, traditional textile
                  and wholesale markets, the Book Market and the famous Spice
                  Market. You can also discover historic religious landmarks
                  such as Fatehpuri Masjid, Gurudwara Sis Ganj Sahib and the
                  Jain Temple.
                </p>

                <p>
                  Enjoy the city at your own pace, depending on your interests,
                  available time and sightseeing preferences.
                </p>
              </div>
            </div>
          </div>

          {/* Day 10: Farewell and Departure */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 10: Farewell and Departure
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                    alt="Airport departure at the end of the Royal Triangle Odyssey tour"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed">
                After exploring India's historic cities, royal heritage and
                cultural treasures, it is time to take home wonderful memories
                of your Royal Triangle Odyssey. Your dedicated driver will
                arrange your transfer to the airport according to your flight
                schedule. We wish you a safe and pleasant journey home!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
