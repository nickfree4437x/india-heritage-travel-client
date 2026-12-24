
"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="py-0">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[16px] sm:text-[20px] md:text-[24px] font-semibold text-center mb-2 text-[#2c2c2c] tracking-wide">
          Detailed Itinerary
        </h2>

        <div className="space-y-12">
          {/* Day 1-3: Delhi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1-3: Delhi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Upon arrival at Delhi Airport, our representative will welcome
              you and arrange your transfer to the hotel. Depending on your
              arrival time and preferences, you can begin exploring Delhi's
              rich history and culture, including iconic landmarks such as
              India Gate, Qutub Minar and the lively streets of Old Delhi.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779544915/i1_pgldvx.jpg"
                    alt="Historic landmarks and heritage sightseeing in Delhi"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Visit important landmarks such as the Red Fort and Humayun's
                  Tomb. Experience the spiritual atmosphere of the Lotus Temple
                  and Akshardham Temple, and enjoy a traditional rickshaw ride
                  through the vibrant lanes of Chandni Chowk.
                </p>
                <p className="mt-2">
                  Explore Delhi at your own pace, discovering its fascinating
                  blend of historical heritage, cultural traditions and modern
                  city life. Your sightseeing can be customised according to
                  your interests and available time.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">Next stop: Agra</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A journey of approximately 4 hours (230 km) takes you to Agra,
                the historic City of Love.
              </p>
            </div>
          </div>

          {/* Day 3-4: Agra */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3-4: Agra
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Discover Agra's rich Mughal heritage and romantic charm. Enjoy
              the timeless beauty of the Taj Mahal, including the opportunity
              to admire its magnificent architecture during sunrise or sunset.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779544956/i2_dnkqy6.jpg"
                    alt="Taj Mahal and Mughal heritage attractions in Agra"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore the impressive Agra Fort and discover other historic
                  treasures, including Akbar's Tomb, Jama Masjid and
                  Itimad-ud-Daulah's Tomb.
                </p>
                <p>
                  You can also visit Fatehpur Sikri, a remarkable historic
                  complex showcasing the architectural legacy of the Mughal
                  Empire. Please note that the Taj Mahal remains closed on
                  Fridays.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Jaipur</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Continue your journey with an approximately 4.5-hour drive
                covering 250 km.
              </p>
            </div>
          </div>

          {/* Day 4-6: Jaipur */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 4-6: Jaipur
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Experience Jaipur, Rajasthan's enchanting capital, founded in
              1727 by Maharaja Sawai Jai Singh II. Known as the Pink City,
              Jaipur welcomes you with magnificent forts, royal palaces,
              traditional markets and remarkable architecture.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545006/i3_mnjilg.webp"
                    alt="Jaipur Pink City and its royal heritage architecture"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore the architectural treasures of Jaipur, including
                  City Palace, Jal Mahal, Hawa Mahal and the historic Jantar
                  Mantar Observatory. Discover the grandeur of Amber Fort and
                  visit the beautiful Birla Temple.
                </p>
                <p className="mt-2">
                  Spend time exploring the traditional markets of Johari
                  Bazaar and the surrounding shopping streets, known for
                  jewellery, handicrafts, textiles and Rajasthani souvenirs.
                  Experience the unique combination of royal history and
                  vibrant local culture.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Delhi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Return to Delhi before continuing your journey towards
                Rishikesh for the yoga and wellness experience.
              </p>
            </div>
          </div>

          {/* Day 6: Delhi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6: Delhi
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Arrive back in Delhi in the morning and take some time to rest
              after your journey. Later, continue towards Rishikesh, the
              renowned destination for yoga, meditation and spiritual
              experiences.
            </p>
          </div>

          {/* Day 7: Rishikesh */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 7: Rishikesh
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Arrive in Rishikesh, popularly known as the Yoga Capital of the
              World. After checking into your hotel, enjoy a city tour and
              explore some of its well-known ashrams, celebrated for their
              teachings in yoga, meditation and philosophy. Experience the
              peaceful atmosphere of this spiritual town and prepare for the
              wellness programme ahead.
            </p>
          </div>

          {/* Day 8-12: Rishikesh Yoga Journey */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 8-12: Yoga and Meditation Journey – Rishikesh
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Begin your wellness journey with meditation classes and
                rejuvenating yoga sessions designed to support your physical
                and mental well-being.
              </p>
              <p className="mt-2">
                Enjoy wholesome meals throughout the day, along with
                enlightening lectures and opportunities to deepen your
                understanding of yoga and its traditional practices.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545094/i6_nfuxkx.jpg"
                    alt="Yoga and meditation sessions during a Rishikesh wellness retreat"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Continue your day with an afternoon tea break, followed by
                  additional yoga and meditation sessions extending into the
                  early evening.
                </p>
                <p className="mt-2">
                  End your day with a nourishing dinner and time to relax,
                  reflect and embrace the peaceful atmosphere of Rishikesh.
                </p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Delhi</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Return to Delhi with an approximately 3.5-hour drive covering
                255 km.
              </p>
            </div>
          </div>

          {/* Day 13: Delhi */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 13: Delhi
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545158/i7_kiucjj.webp"
                    alt="Wellness and yoga retreat experience in India"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Begin your morning with an advanced yoga session, including
                  an interactive question-and-answer discussion to reflect on
                  your learning and progress throughout the programme.
                </p>
                <p className="mt-2">
                  After breakfast, travel comfortably back to Delhi. Upon
                  arrival, check into your hotel and enjoy a relaxing evening.
                </p>
              </div>
            </div>
          </div>

          {/* Day 14: Departure Preparation */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 14: Departure Preparation
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Enjoy some leisure time at your hotel or explore Delhi's lively
              markets before your departure. You can visit Chandni Chowk,
              Kinari Bazaar, the Textile Market, the Book Market and the
              famous Spice Market.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
              <div className="w-full">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779545200/i8_q5i2zr.jpg"
                    alt="Delhi markets and cultural attractions"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  If you enjoy art, architecture and religious heritage,
                  consider visiting Fatehpuri Mosque, Sis Ganj Gurudwara,
                  the Jain Temple or the Shiva Temple. Spend your remaining
                  time exploring the city at your own pace.
                </p>
              </div>
            </div>
          </div>

          {/* Day 15: Departure */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 15: Departure
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              As your journey comes to an end, your driver will arrange your
              transfer to the airport according to your flight schedule.
              Take home wonderful memories of India's heritage, spiritual
              traditions and your rejuvenating yoga experience. Have a safe
              journey!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
