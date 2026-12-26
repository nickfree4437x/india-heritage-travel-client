import Link from "next/link";

export default function ItinerarySection() {
  return (
    <section id="two-day-itinerary" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
          A 2 Day Itinerary (and the One to Two Day Option)
        </h2>

        <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light mb-4 md:mb-6">
          Allocating two full days from Chhatrapati Sambhajinagar (Aurangabad)
          lets you experience both sites at an unhurried pace. If you are still
          mapping your broader route across the country, see our guide on{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/how-to-plan-a-trip-to-india"
            className="hover:underline font-normal text-[#7C5C38]"
          >
            planning a trip to India
          </Link>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div className="border border-gray-200 rounded-md p-5">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#8B3E1F] mb-1">
              Day 1
            </p>
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-2">
              Ellora Caves, Daulatabad Fort &amp; City Heritage
            </h3>
            <ul className="space-y-2 text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light list-disc list-inside">
              <li>
                <strong>Morning (7:30 to 11:30 AM):</strong> Drive ~30 km to Ellora.
                Begin at the Kailasa Temple (Cave 16) in softer morning light,
                then explore Buddhist Caves 1 to 12 (especially Cave 10) and Jain
                Caves 30 to 34.
              </li>
              <li>
                <strong>Midday / Afternoon:</strong> Stop at Daulatabad Fort on
                the return road toward Chhatrapati Sambhajinagar, allowing
                60 to 90 minutes for the lower ramparts or ascent.
              </li>
              <li>
                <strong>Late Afternoon:</strong> Visit Bibi ka Maqbara and
                Panchakki before dinner in the old city.
              </li>
            </ul>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-[#8B3E1F] mb-1">
              Day 2
            </p>
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-2">
              Full Day Excursion to Ajanta Caves
            </h3>
            <ul className="space-y-2 text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light list-disc list-inside">
              <li>
                <strong>Early Departure (7:00 AM):</strong> Drive ~100 to 105 km
                northeast (2 to 3 hours) to arrive shortly after gates open at 9:00
                AM, then board the site shuttle from the visitor centre.
              </li>
              <li>
                <strong>Cave Circuit (9:30 AM to 1:30 PM):</strong> Prioritize
                painted Caves 1, 2, 16, and 17 alongside chaitya halls 9, 10,
                19, and 26, pausing at the gorge viewpoint if open.
              </li>
              <li>
                <strong>Afternoon Return:</strong> Have lunch near the visitor
                complex and drive back to Chhatrapati Sambhajinagar in the late
                afternoon.
              </li>
            </ul>
          </div>
        </div>

        {/* One-day honest assessment */}
        <div className="rounded-md border border-gray-200 bg-[#faf8f5] p-5">
          <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#2c2c2c] mb-1.5">
            Can You Visit Ajanta and Ellora in One Day?
          </h3>
          <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light text-justify">
            Although technically feasible, if you begin early enough and have your own transportation,
             it is definitely not advisable. These two caves are located at a distance of about 100 kilometers 
             from each other, and it takes three to four hours to visit each of them by foot. Visiting both 
             will make the whole day a race and also don&apos;t forget that you can&apos;t visit both of them on Monday 
             and Tuesday. If you have just one day for visiting, then Ellora should be your destination.
          </p>
        </div>
      </div>
    </section>
  );
}
