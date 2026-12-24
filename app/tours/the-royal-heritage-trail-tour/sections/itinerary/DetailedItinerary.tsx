
"use client";

import Image from "next/image";

export default function ItinerarySection() {
  return (
    <section className="space-y-12 md:py-4" aria-label="Tour itinerary">

      <h2 className="text-[16px] sm:text-[20px] md:text-[24px]
        font-semibold text-center -mb-10 text-[#2c2c2c] tracking-wide">
        Detailed Itinerary
      </h2>

      {/* DAY 1-3 DELHI */}
      <div
        id="delhi"
        className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5 scroll-mt-28"
      >
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 1-3: Delhi
        </h3>

        <div className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
          <p>
            Upon your arrival at Delhi Airport, our representative will welcome
            you with a signboard and escort you to your hotel for a comfortable
            stay.
          </p>

          <p className="mt-2">
            If you enjoy starting your day early, you can explore more of
            Delhi's rich history, political heritage and spiritual traditions.
            Discover iconic landmarks such as India Gate, the President's House
            and Parliament House, while learning about the city's role in
            India's freedom struggle.
          </p>

          <p className="mt-2">
            Dive into history at Gandhi Smriti and the remarkable Qutub Minar.
            Experience the charm of Old Delhi with a traditional rickshaw ride,
            exploring landmarks such as Jama Masjid, the Red Fort and Raj Ghat.
            You can also visit Gurudwara Bangla Sahib and the Nizamuddin area.
            Enrich your experience with visits to Akshardham Temple, Humayun's
            Tomb and Lotus Temple. Don't miss the lively Chandni Chowk market
            for local shopping and street experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534607/i1_rigv8k.png"
                alt="Historic landmarks and heritage attractions in Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              We will organise your sightseeing according to your schedule and
              preferences, allowing you to discover Delhi's unique blend of
              historical heritage and modern vibrancy.
            </p>

            <p className="mt-4">
              Some places can be explored according to your convenience,
              personal interests and available time.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <p className="font-semibold text-[14px]">Next stop: Mandawa</p>
          <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
            Approximately a 5.5-hour drive (260 km) from Delhi.
          </p>
        </div>
      </div>

      {/* DAY 3-4 MANDAWA */}
      <div
        id="mandawa"
        className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5 scroll-mt-28"
      >
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 3-4: Mandawa
        </h3>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534648/i2_f3agz1.png"
                alt="Mandawa's painted havelis and traditional Rajasthani frescoes"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              Mandawa is an authentic Rajasthani town where you can experience
              traditional architecture, local culture and rural life. Often
              admired as an open-air art gallery, its streets reveal beautifully
              decorated havelis adorned with colourful frescoes and intricate
              murals.
            </p>

            <p className="mt-4">
              Don't miss a heritage walk through the town, where you can explore
              historic mansions and discover the artistic legacy of the
              Shekhawati region.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <p className="font-semibold text-[14px]">Next stop: Jaipur</p>
          <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
            Approximately a 3-hour drive (175 km) from Mandawa.
          </p>
        </div>
      </div>

      {/* DAY 4-6 JAIPUR */}
      <div
        id="jaipur"
        className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5 scroll-mt-28"
      >
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 4-6: Jaipur
        </h3>

        <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
          <p>
            Jaipur, popularly known as the Pink City, is one of Rajasthan's
            most famous sightseeing destinations. Discover its royal
            architecture and iconic attractions, including Hawa Mahal and
            Jal Mahal.
          </p>
        </div>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534679/i3_fpk4tw.jpg"
                alt="Jaipur's historic architecture and Pink City attractions"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              Explore Jantar Mantar, an 18th-century astronomical observatory
              and UNESCO World Heritage Site. Continue to the magnificent Amber
              Fort and admire its impressive architecture and royal heritage.
            </p>

            <p className="mt-4">
              You can also visit the beautiful Birla Temple and explore Jaipur's
              vibrant traditional markets, including Johari Bazaar and Bapu
              Bazaar, for handicrafts, jewellery, textiles and local shopping.
            </p>
          </div>
        </div>

        <div>
          <p className="font-semibold text-[14px]">Next stop: Agra</p>
          <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
            Approximately a 4.5-hour journey (240 km) from Jaipur to Agra.
          </p>
        </div>
      </div>

      {/* DAY 6-7 AGRA */}
      <div
        id="agra"
        className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5 scroll-mt-28"
      >
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 6-7: Agra
        </h3>

        <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
          Situated on the banks of the Yamuna River, Agra is home to the
          magnificent Taj Mahal, a timeless symbol of love. You can enjoy a
          beautiful view of the Taj Mahal from across the Yamuna River. If time
          permits, explore the impressive Agra Fort on the same day.
        </p>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534727/i4_hi0nnz.png"
                alt="Taj Mahal and Mughal heritage architecture in Agra"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              Consider an early morning visit the following day to witness the
              Taj Mahal at sunrise. The soft morning light creates a memorable
              experience and offers wonderful opportunities to admire its
              architecture.
            </p>

            <p className="mt-4">
              Please note that the Taj Mahal remains closed to visitors on
              Fridays. Plan your visit accordingly.
            </p>
          </div>
        </div>

        <div>
          <p className="font-semibold text-[14px]">Next stop: Delhi</p>
          <p className="text-[12px] sm:text-[13px] font-light text-gray-700">
            Approximately a 4-hour journey (230 km) from Agra to Delhi.
          </p>
        </div>
      </div>

      {/* DAY 7 DELHI */}
      <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 7: Delhi
        </h3>

        <p className="text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
          After returning to Delhi, you have two options. You can relax at your
          hotel and prepare for your departure the following day, or spend some
          additional time exploring the city.
        </p>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779534776/i5_hdkpef.png"
                alt="Traditional markets and cultural attractions in Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              If you feel energetic and wish to explore more, Delhi offers
              several lively markets, including Chandni Chowk, the textile
              markets, the book market and the famous spice market. If you are
              interested in art, architecture and religious heritage, you can
              also consider visiting Fatehpuri Mosque, Sis Ganj Gurudwara,
              the Jain Temple and other nearby cultural landmarks. The choice
              is yours, depending on your pace and preferences.
            </p>
          </div>
        </div>
      </div>

      {/* DAY 8 FAREWELL */}
      <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">
        <h3 className="text-[17px] md:text-lg font-medium text-red-500">
          Day 8: Farewell & Departure
        </h3>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">
          <div className="w-full flex justify-center">
            <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
              <Image
                src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                alt="Departure from Delhi after an India heritage tour"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-light leading-relaxed text-justify">
            <p>
              After discovering India's remarkable heritage and experiencing
              its culture, it is time to take home beautiful memories of your
              journey. Your dedicated driver will transfer you to the airport
              according to your flight schedule.
            </p>

            <p>Safe travels, and we hope to welcome you again!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
