import Link from "next/link";

export default function TicketInformationSection() {
  return (
    <section id="tickets-timings" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
          Tickets, Timings and Closed Days
        </h2>

        <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light mb-4 md:mb-6">
          Both sites are managed by the Archaeological Survey of India (ASI).
          You can check official booking routes and Aurangabad Circle contact
          details on{" "}
          <Link
            href="https://asi.nic.in/pages/WorldHeritageAjantaCaves"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            ASI&apos;s Ajanta page
          </Link>
          . International travellers should also check our{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/india-visa-guide-for-foreign-tourists"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            India visa guide
          </Link>{" "}
          and practical tips on{" "}
          <Link
            href="https://indiaheritagetravel.com/blog/india-currency-guide"
            className="hover:underline font-normal text-[#7C5C38] underline"
          >
            cash, cards and UPI in India
          </Link>{" "}
          before paying for tickets and local transfers.
        </p>

        {/* Closed-Day Trap Callout */}
        <div className="mb-5 rounded-md border border-[#d9c8b4] bg-[#faf8f5] p-4 sm:p-5">
          <p className="text-[15px] sm:text-[16px] font-semibold text-[#8B3E1F] mb-1">
            Avoid the Closure Day Trap
          </p>
          <p className="text-gray-700 text-[12px] sm:text-[13px] md:text-[14.5px] leading-relaxed font-light">
            Ajanta Caves are <strong>closed on Mondays</strong> and Ellora
            Caves are <strong>closed on Tuesdays</strong>. If your trip spans
            Monday and Tuesday, visit <strong>Ellora on Monday</strong> and{" "}
            <strong>Ajanta on Tuesday</strong>. Always confirm holiday
            exceptions before setting out.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-md border border-gray-200">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="bg-[#faf8f5] border-b border-gray-200 text-[#2c2c2c] text-[14px] sm:text-[15px]">
                <th scope="col" className="p-3.5 font-semibold w-[26%]">
                  Visitor Detail
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[37%]">
                  Ajanta Caves
                </th>
                <th scope="col" className="p-3.5 font-semibold w-[37%]">
                  Ellora Caves
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 font-light">
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Opening Hours
                </th>
                <td className="p-3.5">
                  9:00 AM to 5:00 PM (per Incredible India; confirm on the day)
                </td>
                <td className="p-3.5">
                  About sunrise to sunset (ticket counters typically close
                  earlier)
                </td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Weekly Closed Day
                </th>
                <td className="p-3.5">Closed Monday</td>
                <td className="p-3.5">Closed Tuesday</td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Foreign Tourists
                </th>
                <td className="p-3.5">
                  ₹600 per person (online discount rate of ₹550 reported; confirm
                  on ASI portal)
                </td>
                <td className="p-3.5">
                  ₹600 per person (online discount rate of ₹550 reported; confirm
                  on ASI portal)
                </td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Indian, SAARC &amp; BIMSTEC Nationals
                </th>
                <td className="p-3.5">
                  ₹40 per person (online discount rate of ₹35 reported)
                </td>
                <td className="p-3.5">
                  ₹40 per person (online discount rate of ₹35 reported)
                </td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Children Under 15
                </th>
                <td className="p-3.5">Free entry</td>
                <td className="p-3.5">Free entry</td>
              </tr>
              <tr className="align-top">
                <th scope="row" className="p-3.5 font-semibold text-[#2c2c2c]">
                  Shuttle &amp; Camera Rules
                </th>
                <td className="p-3.5">
                  Parking is done in the visitor centre, and visitors need to
                  board a short shuttle bus ride to access the caves
                  (ask for updated information on fares and camera regulations). Flashing prohibited in painted caves.
                </td>
                <td className="p-3.5">
                  Direct road access near the cave entrance; confirm current
                  camera/video fee rules at the ticket counter.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
