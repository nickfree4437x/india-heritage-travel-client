"use client";

import Image from "next/image";

export default function Itinerary() {
  return (
    <section className="py-2">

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

          {/* ================= Day 1-3: Cochin ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 1–3: Cochin
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Upon arrival at Cochin International Airport, our team will welcome you with a signboard and assist you with your transfer to the hotel.
            </p>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              If you arrive early, you can explore Kochi through a local sightseeing tour and discover its rich cultural and colonial heritage.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536653/i1_slqnjw.png"
                    alt="Historic Fort Kochi waterfront and heritage architecture in Kerala"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Begin your sightseeing at St. Francis Church, one of Kochi's historic landmarks. You can then visit the Paradesi Synagogue, located in the historic Jew Town area of Mattancherry.
                </p>

                <p className="mt-2">
                  Continue to Mattancherry Palace, popularly known as the Dutch Palace, which reflects Kochi's rich historical heritage. After sightseeing, enjoy an overnight stay at your hotel in Kochi.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">Next stop: Alleppey</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 1 hour and 20 minutes by road, covering around 55 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 3-4: Alleppey ================= */}       
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 3–4: Alleppey
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Arrive in Alleppey around noon and check in to your houseboat. Enjoy a relaxing cruise across Vembanad Lake and experience the scenic beauty of Kerala's famous backwaters.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536689/i2_phxoqj.png"
                    alt="Traditional houseboat cruising through the scenic Alleppey backwaters in Kerala"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  As you cruise through the narrow waterways and canals, observe the everyday life of local communities, including fishing activities, riverside homes and children enjoying the water.
                </p>

                <p>
                  Along the way, admire the beautiful backwater landscapes and experience the peaceful charm of life around Vembanad Lake.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Thekkady</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 3 hours and 30 minutes by road, covering around 140 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 4-6: Thekkady ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 4–6: Thekkady
            </h3>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              Begin your day with a guided jungle hike at Periyar National Park. This nature experience takes approximately six hours and offers an opportunity to explore the park's lush landscapes and observe its diverse wildlife. You may also have a chance to spot elephants in their natural habitat.
            </p>

            <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              You can also enjoy bamboo rafting on Periyar Lake, offering another way to experience the natural surroundings and wildlife of the Periyar Tiger Reserve.
            </p>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536725/i3_czgnbm.png"
                    alt="Wildlife and lush green landscapes in Thekkady, Kerala"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore the local spice markets, where you can discover aromatic spices such as cinnamon, black pepper and cardamom.
                </p>

                <p className="mt-2">
                  You can also visit nearby spice plantations and learn about the cultivation of cardamom, cinnamon, pepper and coffee.
                </p>

                <p className="mt-2">
                  In the evening, enjoy a Kathakali performance and experience one of Kerala's most celebrated classical dance traditions.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Munnar</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 3 hours by road, covering around 90 kilometres to Munnar.
              </p>
            </div>

          </div>

          {/* ================= Day 6-8: Munnar================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 6–8: Munnar
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                As you arrive in Munnar, enjoy the scenic views of its rolling hills and lush tea plantations. You can also attend a Kalaripayattu performance, showcasing Kerala's traditional martial art.
              </p>

              <p className="mt-2">
                The following morning, enjoy a guided trekking experience covering approximately 9 kilometres over three hours. Explore Munnar's beautiful landscapes, including grasslands, tea plantations and rocky terrain.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536766/i4_kiqcdz.png"
                    alt="Lush tea plantations and scenic green hills in Munnar, Kerala"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Visit the Munnar Tea Museum to discover the history and development of tea plantations in the region.
                </p>

                <p className="mt-2">
                  You can also explore Pothamedu Viewpoint, known for its panoramic views of the surrounding valleys and hills. Other places of interest include the Muthirapuzha River and Idukki Dam, where you can admire the scenic landscapes.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Madurai</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Travel arrangements from Munnar to Madurai to be confirmed.
              </p>
            </div>

          </div>

          {/* ================= Day 8-10: Madurai ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 8–10: Madurai
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536802/i5_srmuj7.png"
                    alt="Meenakshi Amman Temple with its iconic architecture in Madurai, Tamil Nadu"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Visit the famous Meenakshi Amman Temple, dedicated to Goddess Meenakshi, a form of Goddess Parvati. This historic temple is one of Madurai's most important cultural and spiritual landmarks, known for its remarkable Dravidian architecture and religious significance.
                </p>

                <p className="mt-2">
                  You can also explore Madurai Flower Market, known for its colourful displays of fresh flowers and vibrant local atmosphere. Later, visit the Gandhi Memorial Museum, established in 1959, to learn about India's freedom movement and Mahatma Gandhi's legacy.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Thanjavur</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 3 hours by road, covering around 190 kilometres to Thanjavur.
              </p>
            </div>

          </div>

          {/* ================= Day 10-11: Thanjavur ================= */}       
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 10–11: Thanjavur
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                En route to Thanjavur, you can visit the Airavatesvara Temple at Darasuram, a magnificent 12th-century temple dedicated to Lord Shiva. It forms part of the UNESCO-listed Great Living Chola Temples, celebrated for their remarkable architecture and historical significance.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536839/i6_nxz1ap.png"
                    alt="Airavatesvara Temple, a historic Chola-era temple in Tamil Nadu"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore Thanjavur Royal Palace and Museum, home to historic collections and artefacts reflecting the region's royal heritage. You can also visit local handicraft shops to discover traditional Thanjavur metalwork and craftsmanship.
                </p>

                <p className="mt-2">
                  Continue to Brihadeeswara Temple, another magnificent UNESCO-listed Great Living Chola Temple. Admire its impressive architecture, monumental structure and the remarkable artistic achievements of the Chola rulers.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Pondicherry</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 4 hours and 20 minutes by road, covering around 170 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 11-13: Pondicherry ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 11–13: Pondicherry
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536879/i7_ocu1y5.png"
                    alt="French colonial architecture and heritage buildings in Pondicherry"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore Pondicherry, a beautiful Union Territory of India known for its French colonial heritage. Visit the French Quarter, where charming colonial-era buildings, colourful streets and historic architecture reflect the city's unique cultural character. You can also visit the Basilica of the Sacred Heart of Jesus, renowned for its Gothic architectural style.
                </p>

                <p className="mt-2">
                  Later, explore Arulmigu Manakula Vinayagar Temple, dedicated to Lord Ganesha. In the evening, relax along Pondicherry's scenic beaches and enjoy the peaceful coastal atmosphere.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Mahabalipuram</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Approximately 2 hours by road, covering around 100 kilometres.
              </p>
            </div>

          </div>

          {/* ================= Day 13-15: Mahabalipuram ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 13–15: Mahabalipuram
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                Discover Mahabalipuram, a beautiful coastal town known for its sandy beaches, traditional stone crafts and remarkable ancient architecture. Explore its historic monuments and experience the artistic heritage of the Pallava dynasty.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536918/i8_v4vver.png"
                    alt="Ancient Shore Temple and historic stone monuments in Mahabalipuram, Tamil Nadu"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Visit the iconic Shore Temple, an impressive granite monument dating back to the 8th century CE and overlooking the Bay of Bengal.
                </p>

                <p className="mt-2">
                  Continue to Pancha Rathas, a group of five monolithic monuments traditionally named after the Pandavas and Draupadi from the Mahabharata. You can also explore the ancient cave temples carved into the rocky landscape of Mahabalipuram.
                </p>
              </div>

            </div>

            <div>
              <p className="font-semibold text-[14px]">Next stop: Mumbai</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                Transfer to Chennai Airport for your onward flight to Mumbai. Airport transfer and flight schedule to be confirmed.
              </p>
            </div>

          </div>

          {/* ================= Day 15-16: Mumbai ================= */}    
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 15–16: Mumbai
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
                Experience the vibrant energy of Mumbai, India's bustling financial and cultural capital. Begin your sightseeing with the iconic Gateway of India, one of the city's most recognised landmarks overlooking the Arabian Sea.
              </p>
            </div>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779536956/i9_papjom.png"
                    alt="Gateway of India and historic architectural landmarks in Mumbai"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Continue to the magnificent Taj Mahal Palace Hotel and Chhatrapati Shivaji Maharaj Terminus, a UNESCO World Heritage Site renowned for its impressive Victorian Gothic architecture. You can also visit Mani Bhavan, a museum associated with Mahatma Gandhi's life, Haji Ali Dargah and a local Jain temple.
                </p>

                <p className="mt-2">
                  You may also explore Dharavi to learn about its vibrant community, local businesses and small-scale industries through a responsible guided visit.
                </p>
              </div>

            </div>

          </div>
          
          {/* ================= Day 12 ================= */}       
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] md:text-lg font-medium text-red-500">
              Day 16: Farewell and Departure
            </h3>

            <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-5 md:gap-6 items-start">

              <div>
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                    alt="Airport departure at the end of a South India cultural tour"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                After an unforgettable journey through South India's cultural heritage, historic temples, scenic landscapes and vibrant cities, it's time to say goodbye. Your dedicated driver will transfer you to the airport in accordance with your flight schedule, ensuring a smooth departure. We hope you take home wonderful memories of India.
                <span className="block mt-2 font-medium">Safe travels!</span>
              </p>

            </div>

          </div>


        </div>
      </div>

    </section>
  );
}