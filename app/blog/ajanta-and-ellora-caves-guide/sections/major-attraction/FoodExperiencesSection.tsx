import Image from "next/image";
import Link from "next/link";

export default function FoodExperiencesSection() {
  return (
    <section id="where-to-stay-eat" className="w-full bg-white pt-0 pb-7 sm:pt-0 sm:pb-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
          Where to Stay and Eat in Chhatrapati Sambhajinagar (Aurangabad)
        </h2>

        <figure className="mb-5">
          <div className="relative h-[280px] md:h-[420px] lg:h-[600px] overflow-hidden rounded-sm">
            <Image
              src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783597241/0w3a8940_glz7z3.webp"
              alt="Naan khaliya, traditional slow-cooked spiced korma with flaky bread from Chhatrapati Sambhajinagar"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 text-[11px] md:text-[12px] text-gray-600 font-light leading-relaxed">
            Naan khaliya, the signature Deccan Mughlai dish of Chhatrapati
            Sambhajinagar (via amlanthetramp.com).
          </figcaption>
        </figure>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 leading-relaxed font-light">
          <div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              Where to Stay
            </h3>
            <p>
              Base yourself in <strong>Chhatrapati Sambhajinagar</strong>{" "}and not near Ajanta village 
              because there is 
              easy connectivity through flights as well as trains in the city. Moreover, there are 
              good lodging options available ranging from boutiques to full service. There is also 
              direct road link available to Ellora (west) and Ajanta (northeast). Find out the top places
               for high end accommodations all around India.
              {" "}
              <Link
                href="https://indiaheritagetravel.com/blog/top-heritage-hotel-in-india"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                heritage hotels in India
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="text-[16px] sm:text-[18px] font-semibold text-[#2c2c2c] mb-1.5">
              What to Eat
            </h3>
            <p>
              The city&apos;s cuisine consists of Deccan, Mughlai, and Maharashtrian dishes.
              In the old town, some longstanding family run restaurants provide <em>naan khaliya</em> tandoori 
              bread, which is served with mutton or chicken korma and is eaten with regional vegetarian 
              thalis and jowar bhakri. Most kitchens start their evening operations late, so better check
              their timings or learn about their cuisine.
              
              {" "}
              <Link
                href="https://indiaheritagetravel.com/blog/india-food-guide"
                className="hover:underline font-normal text-[#7C5C38] underline"
              >
                what to try in Indian food
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
