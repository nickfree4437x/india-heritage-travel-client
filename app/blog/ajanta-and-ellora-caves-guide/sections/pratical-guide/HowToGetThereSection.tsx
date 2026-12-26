import Link from "next/link";

export default function HowToGetThereSection() {
  return (
    <section id="how-to-get-there" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-3">
          How to Get to Ajanta and Ellora
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[12px] sm:text-[13px] md:text-[14px]  text-gray-700 leading-relaxed font-light">
          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1">
              From Chhatrapati Sambhajinagar (Aurangabad)
            </h3>
            <p>
              Chhatrapati Sambhajinagar (earlier known as Aurangabad) forms the real base
              for both UNESCO World Heritage sites. The location of Ellora is approximately 30
              km to the northwestern side (45 to 60 minutes drive from here). Meanwhile, the
              location of Ajanta is around 100 to 105 km to the northeast (a road journey of
              2 to 3 hours).
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1">
              From Mumbai
            </h3>
            <p>
              Mumbai is about 400 kilometres away. Most domestic and international tourists either fly 
              for about 45 minutes to Chhatrapati Sambhaji Nagar Airport (according to Outlook Traveller
               via ixigo) or travel overnight on a train and drive further in a private car. Do plan an overnight 
               stay at the city and not a day's journey from Mumbai.
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1">
              From Pune
            </h3>
            <p>
              The distance between Pune and Chhatrapati Sambhajinagar lies
              between 235 to 240 km to its southwest. If you travel by road on
              National Highway 60, also called Ahmednagar Ahilyanagar route,
              then it will usually take you 4.5 to 6 hours. However, train travel will
              take more time (7 to 10 hours).
            </p>
          </div>

          <div className="border border-gray-200 rounded-md p-5">
            <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1">
              Airport and Railway Naming
            </h3>
            <p>
              The city&apos;s main railway hub was officially{" "}
              <Link
                href="https://www.indiatvnews.com/maharashtra/aurangabad-railway-station-renamed-as-chhatrapati-sambhajinagar-station-latest-updates-2025-10-26-1014413"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38]"
              >
                station renamed in October 2025
              </Link>{" "}
              to Chhatrapati Sambhajinagar (code <strong>CPSN</strong>), and an{" "}
              <Link
                href="https://www.lokmattimes.com/aurangabad/airport-to-be-named-chhatrapati-sambhajinagar-airport/amp"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-normal text-[#7C5C38]"
              >
                airport rename
              </Link>{" "}
              was approved in December 2025. When searching flight or rail
              timetables, check both &ldquo;Chhatrapati Sambhajinagar&rdquo; and
              &ldquo;Aurangabad&rdquo; (airport code <strong>IXU</strong>).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
