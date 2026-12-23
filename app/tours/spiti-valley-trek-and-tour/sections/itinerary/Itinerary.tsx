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

          {/* ================= Day 1: Delhi ================= */}     
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 1: Delhi
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Upon your arrival at Delhi Airport, our representative will welcome you with a signboard and assist you with your transfer to the hotel for a comfortable stay.
              </p>

              <p className="mt-2">
                Depending on your arrival time, explore Delhi's rich history, political heritage and spiritual landmarks. Discover iconic attractions such as India Gate, Rashtrapati Bhavan (President's House) and Parliament House, which reflect the city's historical and national significance.
              </p>

              <p className="mt-2">
                Continue your exploration with Gandhi Smriti and the historic Qutub Minar. Experience the charm of Old Delhi with a traditional rickshaw ride through its lively streets, discovering landmarks such as Jama Masjid, Red Fort and Raj Ghat. You can also visit Gurudwara Bangla Sahib, Nizamuddin Dargah, Akshardham Temple, Humayun's Tomb and the Lotus Temple. Don't miss the vibrant Chandni Chowk market for a memorable shopping experience.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542560/i1_kgafgg.webp"
                    alt="Historic landmarks and architecture in Delhi, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Your sightseeing experience will be planned according to your arrival schedule and personal preferences, allowing you to discover Delhi's fascinating blend of historic heritage and modern city life.
                </p>

                <p className="mt-2">
                  The attractions covered will depend on the available time and your preferred sightseeing schedule.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Chandigarh
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 4-hour drive (243 km) from Delhi.
              </p>
            </div>

          </div>

          {/* ================= Day 2: Chandigarh ================= */}          
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 2: Chandigarh
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Often regarded as a gateway to the Himalayas, Chandigarh is a beautiful planned city and a pleasant stop on your journey towards the mountains of Himachal Pradesh. Known for its modern architecture, organised urban layout and green surroundings, the city offers a refreshing introduction to your Himalayan journey.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542611/i2_r4njgs.jpg"
                    alt="Rock Garden featuring artistic sculptures made from recycled materials in Chandigarh"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Visit the famous Rock Garden of Chandigarh, an extraordinary sculpture garden created by Nek Chand using discarded household and industrial materials. Its creative installations and artistic structures make it one of the city's most distinctive attractions.
                </p>

                <p className="mt-2">
                  Later in the evening, visit the beautiful Sukhna Lake, situated at the foothills of the Shivalik Range. Enjoy the peaceful lakeside atmosphere, scenic surroundings and refreshing breeze before continuing your Himalayan adventure.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Manali
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 6–8-hour drive (268 km) from Chandigarh.
              </p>
            </div>

          </div>

          {/* ================= Day 3-4: Manali ================= */}        
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 3–4: Manali
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Surrounded by the majestic Pir Panjal and Dhauladhar mountain ranges, Manali is one of the most popular hill stations in Himachal Pradesh. Known for its lush green forests, snow-capped peaks, scenic valleys and the refreshing atmosphere of the Himalayas, this beautiful destination offers a memorable mountain experience.
              </p>

              <p className="mt-2">
                Enjoy a scenic drive alongside the beautiful Beas River and visit the historic Hadimba Devi Temple, built in 1553. Surrounded by cedar forests, the temple is famous for its distinctive four-tiered pagoda-style roof and intricately carved wooden entrance.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542657/i3_avnoit.jpg"
                    alt="Snow-capped Himalayan mountains and scenic landscapes in Manali"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Explore Old Manali, known for its charming streets, relaxed atmosphere and distinctive mountain-town character. Enjoy the local cafés, traditional surroundings and beautiful views of the valley.
                </p>

                <p className="mt-2">
                  Later, visit Mall Road, the heart of Manali, where you can explore local markets, shops, restaurants and cafés. It is a great place to experience the lively atmosphere of this popular Himalayan hill station and enjoy some shopping.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Chandratal
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 3.7-hour drive (111 km) from Manali.
              </p>
            </div>

          </div>

          {/* ================= Day 5: Chandratal ================= */}          
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 5: Chandratal
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Continue your journey towards Chandratal Lake via the Atal Tunnel, enjoying the spectacular Himalayan scenery along the way. As you travel, the landscape gradually changes from lush green valleys and cascading waterfalls to rugged mountains, rocky terrain and snow-covered peaks. You may also spot sheep and horses grazing in the mountain meadows.
              </p>

              <p className="mt-2">
                Stop at Batal for lunch before continuing towards Chandratal. On arrival, admire the breathtaking surroundings of this high-altitude lake and enjoy the peaceful atmosphere of the nearby campsites. As evening approaches, take in the clear mountain skies and the beautiful views of the surrounding Himalayan landscape.
              </p>

              <p className="mt-2">
                Wake up early to experience the beautiful mountain sunrise, when the changing sunlight illuminates the surrounding rocky peaks and creates a spectacular natural landscape.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542709/i4_zvyz7m.jpg"
                    alt="Chandratal Lake surrounded by the rugged Himalayan mountains in Himachal Pradesh"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Enjoy a scenic walk or hike towards Chandratal Lake, famous for its crystal-clear waters and changing shades of blue and green. The breathtaking mountain reflections make it one of the most memorable natural attractions in Spiti Valley.
                </p>

                <p className="mt-2">
                  During the warmer months, the surrounding landscape comes alive with seasonal alpine wildflowers, adding to the beauty of this peaceful Himalayan destination.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Kaza
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 3-hour drive (97.7 km) from Chandratal.
              </p>
            </div>

          </div>

          {/* ================= Day 6: Kaza ================= */}          
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 6: Kaza
            </h3>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542753/i5_gfpu6g.jpg"
                    alt="Kaza town surrounded by rugged Himalayan mountains in Spiti Valley"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Continue your journey towards Kaza, the main town and administrative headquarters of Spiti Valley. The route offers spectacular views of rugged mountain landscapes, remote Himalayan villages and dramatic high-altitude scenery.
                </p>

                <p className="mt-2">
                  Kaza is an important centre for exploring the cultural heritage and natural beauty of Spiti. Take some time to experience the peaceful mountain atmosphere, explore the local surroundings and enjoy the unique lifestyle of this Himalayan town.
                </p>

                <p className="mt-2">
                  After exploring Kaza, enjoy your dinner and relax at your hotel for an overnight stay.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Tabo
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 1.5-hour drive (47.9 km) from Kaza.
              </p>
            </div>

          </div>

          {/* ================= Day 7-8: Tabo ================= */}
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px]  font-semibold text-red-500">
              Day 7-8: Tabo
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p className="mt-2">
               Tabo is the land of famous Buddhist monasteries- ‘Tabo Monastery’ which is said to be over thousand years old. 
              </p>
              <p className="mt-2">
                Here the land looks barren with no vegetation. It is the largest monastic complex of Spiti which is declared as a protected monument under Archaeological Survey of India. There are many manuscripts, well-preserved statues, extensive murals, priceless collection of Thankas & frescoes. The ancient painting here tells the cycle of Buddha 7 legends from the Jataka Tales & were made in Tibetan style by artists from Kashmir. It is also known as Ajanta of Himalayas
              </p>
            </div>
            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full md:w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542798/i6_brhwhh.jpg"
                    alt="Tabo Monastery and ancient Buddhist architecture in Spiti Valley"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p> 
                 There is also an assembly hall in the caves & painting on the rock face.
                </p>
                <p className="mt-2">
                 Head out to Gue village tour which is a small village at altitude of almost 3000 meters. It have India’s only known mummy preserved naturally which was identified as that of monk Sangha Tenzin. It is believed to be aroud 500-600 years old.
                </p>
              </div>
            </div>
            <div>
              <p className="font-semibold text-[14px]">Next stop: Langza</p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">A 2 hour drive (63.8 km) from Tabo.</p>
            </div>
          </div>

          {/* ================= Day 9-10 Langza ================= */}      
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 9–10: Langza
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Surrounded by snow-capped mountains, rugged landscapes and green pastures, Langza is one of the most picturesque villages in Spiti Valley. The village is famous for its magnificent golden Buddha statue, traditional Himalayan architecture and the ancient Lang Temple, which holds cultural and spiritual significance for the local community.
              </p>

              <p className="mt-2">
                Langza is also renowned for its rich marine fossil deposits. Millions of years ago, this region was part of the ancient Tethys Sea, and visitors can discover fossilised marine organisms in the surrounding landscape, offering a fascinating glimpse into the geological history of the Himalayas.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542841/i7_anuirl.jpg"
                    alt="Golden Buddha statue overlooking the Himalayan landscape in Langza, Spiti Valley"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Continue your exploration with visits to the nearby villages of Komic and Hikkim. Komic is known for its high-altitude location and traditional Buddhist monastery, while Hikkim is famous for its remote mountain post office, one of the region's most distinctive attractions.
                </p>

                <p className="mt-2">
                  Enjoy the spectacular mountain views, experience the traditional lifestyle of these remote Himalayan settlements and discover the unique cultural heritage of Spiti Valley.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Manali
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5.7-hour drive (195.7 km) from Langza.
              </p>
            </div>

          </div>

          {/* ================= Day 10-11: Manali  ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 10–11: Manali
            </h3>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542899/i7_rsld6m.jpg"
                    alt="Scenic mountain valleys and snow-covered Himalayan peaks in Manali"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  Return to Manali, a popular Himalayan hill station that serves as an important gateway to the Lahaul and Spiti regions as well as Leh-Ladakh. Surrounded by beautiful mountain valleys, lush greenery and snow-covered peaks, Manali offers a refreshing atmosphere after exploring the remote landscapes of Spiti Valley.
                </p>

                <p className="mt-2">
                  Enjoy some leisure time exploring the scenic surroundings of Manali. Later, visit Mall Road in the evening, where you can explore local shops, cafés and restaurants while experiencing the lively atmosphere of this popular mountain destination.
                </p>
              </div>

            </div>

            <div className="pt-2">
              <p className="font-semibold text-[14px]">
                Next stop: Chandigarh
              </p>
              <p className="text-[12px] sm:text-[13px] font-[300] text-gray-700">
                A 5.7-hour drive (270.7 km) from Manali.
              </p>
            </div>

          </div>

          {/* ================= Day 12: Chandigarh  ================= */}         
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 12: Chandigarh
            </h3>

            <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
              <p>
                Located near the foothills of the Shivalik Range, Chandigarh is renowned for its well-planned urban layout, modern architecture and beautifully maintained green spaces. The city derives its name from Chandi Mandir, a temple dedicated to Goddess Chandi, with "garh" meaning fort.
              </p>
            </div>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779542963/i8_i2efml.jpg"
                    alt="Modern architecture and landscaped gardens in Chandigarh, India"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  The name Chandigarh reflects the city's connection with Goddess Chandi and the historic Chandi Mandir. Beyond its cultural roots, the city is admired for its distinctive architectural planning and organised urban design.
                </p>

                <p className="mt-2">
                  Explore the city's broad tree-lined boulevards, landscaped gardens and impressive government buildings. Chandigarh offers a pleasant blend of cultural heritage, modern architecture and peaceful surroundings, making it a memorable stop before your onward journey.
                </p>
              </div>

            </div>

          </div>

          {/* ================= Day 15 ================= */}       
          <div className="bg-white rounded-md shadow-sm border border-[#eee7dd] p-6 space-y-5">

            <h3 className="text-[17px] font-semibold text-red-500">
              Day 15: Departure
            </h3>

            <div className="grid md:grid-cols-[350px_1fr] gap-4 items-start">

              {/* IMAGE */}
              <div className="w-full flex justify-center">
                <div className="relative h-[240px] w-full rounded-md overflow-hidden shadow-sm bg-[#f8f5f0]">
                  <Image
                    src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779526015/farewal_quhndt.jpg"
                    alt="Airport departure after an unforgettable Spiti Valley tour"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="text-gray-700 text-[12px] md:text-[13px] font-[300] leading-relaxed text-justify">
                <p>
                  After an unforgettable journey through the breathtaking landscapes, ancient monasteries and traditional villages of Spiti Valley, it is time to begin your journey back home.
                </p>

                <p className="mt-2">
                  Your dedicated driver will ensure a comfortable transfer to the airport according to your flight schedule, bringing your Himalayan adventure to a smooth and memorable conclusion.
                </p>

                <p className="mt-2">
                  We hope you take home wonderful memories of your Spiti Valley journey. Wishing you a safe and pleasant flight!
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}