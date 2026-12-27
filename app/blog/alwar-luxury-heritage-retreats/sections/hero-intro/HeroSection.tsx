
"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Facebook, Twitter, UserPen } from "lucide-react";
import { FaWhatsapp, FaPinterestP } from "react-icons/fa";

import BlogBreadcrumb from "@/src/common/Breadcrumb/BlogBreadcrumb";

export default function HeroSection() {
  const shareUrl =
    "https://indiaheritagetravel.com/blog/alwar-luxury-heritage-retreats";

  const shareTitle =
    "Alwar Luxury Heritage Hotels and Retreats: Forgotten Palaces, Wild Aravallis and Royal Stays";

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(shareTitle);
  const encodedWhatsappText = encodeURIComponent(
    `${shareTitle} ${shareUrl}`
  );

  return (
    <section className="w-full bg-white">
      {/* Hero Image */}
      <div className="relative h-[68vh] sm:h-[78vh] lg:h-[88vh] w-full overflow-hidden">
        <Image
          src="https://res.cloudinary.com/dja5yspwr/image/upload/v1791786064/pexels-jatin-chaudhary-820545799-34548994_bizxlx.jpg"
          alt="Siliserh Lake Palace beside its lake among the Aravalli hills near Alwar, Rajasthan, at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Breadcrumb */}
      <BlogBreadcrumb title="Alwar Luxury Heritage Hotels and Retreats: Forgotten Palaces, Wild Aravallis and Royal Stays" />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="py-6 sm:py-8 lg:py-8 text-center">
          {/* Title */}
          <h1
            className="
              text-[18px] sm:text-[22px] md:text-[26px]
              tracking-wide
              text-[#2c2c2c]
              font-semibold
              max-w-6xl
              mx-auto
            "
          >
            Alwar Luxury Heritage Hotels and Retreats:
            <br />
            Forgotten Palaces, Wild Aravallis and Royal Stays
          </h1>

          {/* Description */}
          <p
            className="
              mt-2
              text-[#5f5f5f]
              text-[12px] leading-5
              sm:text-[13px]
              max-w-4xl
              mx-auto
              font-light
            "
          >
            Discover luxury heritage hotels in Alwar, Rajasthan: Siliserh Lake Palace, Hill Fort
            Kesroli, Tijara Fort Palace, Amanbagh, Bala Quila, City Palace and Sariska Tiger Reserve.
          </p>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-[#1f1f1f] mt-4 sm:mt-6" />

          {/* Meta Info */}
          <div
            className="
              mt-2
              flex flex-col gap-4
              sm:flex-row sm:items-center sm:justify-between
            "
          >
            {/* Left Side - Author & Freshness Info */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#5f5f5f] justify-center sm:justify-start">
              <div className="flex items-center gap-2">
                <MessageCircle size={15} strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[13px] font-light">0</span>
              </div>

              <time
                dateTime="2026-07-09"
                className="text-[13px] font-light"
              >
                12 October 2026
              </time>

              <span className="text-[13px] md:text-[14px] font-light text-[#7C5C38]">
                Last reviewed:{" "}
                <time dateTime="2026-12-03">27 December 2026</time>
              </span>

              <div className="flex items-center justify-center gap-1.5 text-[13px] font-light text-gray-700">
                <UserPen className="h-4 w-4 text-gray-600" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  By Isha, India Heritage Travel
                </span>
              </div>
            </div>

            {/* Right Side - Social Share */}
            <div className="flex items-center gap-5 justify-center sm:justify-end">
              <span className="text-[#555] text-[13px] font-light">
                Shares :
              </span>

              <div className="flex items-center gap-4 text-black">
                <Link
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share this article on Facebook"
                  className="hover:text-[#7C5C38] transition-colors duration-300"
                >
                  <Facebook size={15} strokeWidth={2} />
                </Link>

                <Link
                  href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share this article on Twitter"
                  className="hover:text-[#7C5C38] transition-colors duration-300"
                >
                  <Twitter size={15} strokeWidth={2} />
                </Link>

                <Link
                  href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share this article on WhatsApp"
                  className="hover:text-[#7C5C38] transition-colors duration-300"
                >
                  <FaWhatsapp size={15} />
                </Link>

                <Link
                  href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share this article on Pinterest"
                  className="hover:text-[#7C5C38] transition-colors duration-300"
                >
                  <FaPinterestP size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
