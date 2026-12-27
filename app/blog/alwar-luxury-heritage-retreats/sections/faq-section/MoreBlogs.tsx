// app/blogs/india-food-guide/components/MoreFoodSection.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";



// Related blogs data
const blogs = [
  {
    title:
      "Neemrana Fort Palace Stay: The Art of Staying in a Historic Fort",
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1791613344/pexels-pramodtiwari-33797765_qphwvf.jpg",
    date: "10 October",
    slug: "neemrana-fort-palace-stay",
  },
  {
    title:
      "Maheshwar Heritage Travel Guide: Royal Palaces, Narmada Ghats & Timeless Culture",
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1789547607/pexels-arvind-aditya-253087253-13214083_mecr3u.jpg",
    date: "16 September",
    slug: "maheshwar-heritage-travel-guide",
  },
  {
    title:
      "Jawai Travel Guide: Where Luxury Meets Leopard Country",
    image: "https://res.cloudinary.com/dja5yspwr/image/upload/v1787455333/advik-mehta-J7g4hCd8oDo-unsplash_iouelw.jpg",
    date: "23 August",
    slug: "jawai-travel-guide-leopard-country-rajasthan",
  },
];

export default function MoreFoodSection() {
  return (
    <section
      id="related-guides"
      className="w-full bg-white py-8 sm:py-10 border-t border-[#ddd4ca]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[20px] sm:text-[22px] md:text-[24px] font-semibold text-[#2c2c2c] tracking-wide mb-6">
          Related Heritage Travel Guides
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`https://indiaheritagetravel.com/blog/${blog.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-sm h-[240px] sm:h-[260px] bg-[#faf8f5] border border-[#ece7de]">
                {blog.image ? (
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    quality={80}
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="text-[12px] uppercase tracking-widest text-[#8B6F47] mb-2">
                      UNESCO Heritage
                    </span>
                    <span className="text-[17px] font-medium text-[#2c2c2c]">
                      Konark Sun Temple
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
              </div>

              <div className="pt-5">
                <h3 className="text-[17px] md:text-[18px] leading-snug font-medium text-[#111] break-words transition-colors duration-300 group-hover:text-[#7C5C38]">
                  {blog.title}
                </h3>

                <div className="flex items-center gap-5 mt-3 text-[#5f5f5f] text-[14px] font-light">
                  <div className="flex items-center gap-2">
                    <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>0</span>
                  </div>
                  <span>{blog.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}