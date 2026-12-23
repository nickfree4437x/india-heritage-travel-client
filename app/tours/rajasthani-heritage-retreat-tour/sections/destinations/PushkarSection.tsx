
import Image from "next/image";

export default function PushkarSection() {
  return (
    <div
      id="pushkar"
      className="w-full max-w-5xl mx-auto scroll-mt-20 md:scroll-mt-24"
    >

      {/* Heading */}
      <h2 className="text-[16px] sm:text-[20px] md:text-[20px] lg:text-[22px] tracking-wide text-[#2c2c2c] font-semibold mb-2 sm:mb-3">
        Pushkar – Spiritual Heritage & Camel Fair
      </h2>

      {/* Description */}
      <div className="text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed text-[12px] sm:text-[13px] font-[300] md:text-[14px] text-justify space-y-3 sm:space-y-4">
        <p>
          Discover Pushkar, one of Rajasthan's most renowned spiritual destinations, famous for its sacred Pushkar Lake and the revered Brahma Temple. The town holds great religious significance for Hindu pilgrims and offers a peaceful atmosphere shaped by ancient traditions, temples, and vibrant local culture.
        </p>

        <p>
          Pushkar is also famous for its annual Camel Fair, traditionally held around Kartik Purnima. This colourful cultural gathering brings together camel and livestock traders, farmers, local communities, and visitors from across Rajasthan and beyond. Experience traditional festivities, local markets, folk performances, and the unique cultural heritage of this historic town.
        </p>
      </div>

      {/* Image */}
      <div className="w-full rounded-md overflow-hidden shadow-md -mb-2 md:mb-0">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779528390/pushkar_dfkyko.jpg"
          alt="Pushkar Lake and Brahma Temple in Rajasthan"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 1024px"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>

    </div>
  );
}
