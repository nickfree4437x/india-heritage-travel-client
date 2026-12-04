import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Facebook, Twitter, UserPen } from "lucide-react";
import { FaWhatsapp, FaPinterestP } from "react-icons/fa";

import BlogBreadcrumb from "@/src/common/Breadcrumb/BlogBreadcrumb";

export default function HeroSection() {
  const shareUrl =
    "https://indiaheritagetravel.com/blog/ajanta-and-ellora-caves-guide";
  const shareTitle =
    "Ajanta & Ellora Caves Guide: Tickets, Timings & 2-Day Itinerary";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(shareTitle);

  return (
    <section className="w-full bg-white">
      {/* Hero Image */}
      <div className="relative h-[68vh] sm:h-[78vh] lg:h-[88vh] w-full overflow-hidden">
        <Image
          src="https://res.cloudinary.com/dja5yspwr/image/upload/v1783592350/pexels-roman-saienko-1867764487-36098238_kouz4s.jpg"
          alt="Ancient rock-cut Buddhist cave architecture at Ajanta Caves, UNESCO World Heritage Site, Maharashtra, India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Breadcrumb */}
      <BlogBreadcrumb title="Ajanta & Ellora Caves Guide" />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="py-6 sm:py-8 text-center">
          {/* Title */}
          <h1
            className="
              text-[22px] sm:text-[26px] md:text-[32px]
              leading-tight tracking-wide
              text-[#2c2c2c]
              font-semibold
              max-w-4xl
              mx-auto
            "
          >
            Ajanta &amp; Ellora Caves Guide: How to Visit Both (Tickets, Timings
            and a 2 Day Plan)
          </h1>

          {/* Description */}
          <p
            className="
              mt-3
              text-[#5f5f5f]
              text-[14px] sm:text-[15px] leading-relaxed
              max-w-3xl
              mx-auto
              font-light
            "
          >
            Two UNESCO World Heritage Sites in Maharashtra Ajanta&apos;s painted
            Buddhist monasteries and Ellora&apos;s monolithic Kailasa
            Temple planned cleanly from Chhatrapati Sambhajinagar (Aurangabad).
          </p>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-[#1f1f1f] mt-5 sm:mt-6" />

          {/* Meta Info */}
          <div
            className="
              mt-4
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
                09 July 2026
              </time>

              <span className="text-[13px] font-normal text-[#7C5C38]">
                Last reviewed:{" "}
                <time dateTime="2026-12-03">3 December 2026</time>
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
