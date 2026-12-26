import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

type RelatedBlog = {
  title: string;
  image?: string;
  alt: string;
  date: string;
  slug: string;
};

const blogs: RelatedBlog[] = [
  {
    title: "Hampi Travel Guide: Explore the Ruins of Vijayanagara",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783496231/pavan-kumaar-9eZ7rB42xow-unsplash_xfmove.jpg",
    alt: "Hampi stone temple and boulder landscape in Karnataka, India",
    date: "08 July",
    slug: "hampi-travel-guide",
  },
  {
    title: "Khajuraho Temples Travel Guide: Sculptures, History & Tips",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783253328/deepak-gupta-w_tW5yW7h4c-unsplash_jzg3e3.jpg",
    alt: "Khajuraho stone temple architecture in Madhya Pradesh, India",
    date: "05 July",
    slug: "khajuraho-temples-travel-guide",
  },
  {
    title: "Konark Sun Temple Guide: Architecture, History & Visit Tips",
    image:
      "https://res.cloudinary.com/dja5yspwr/image/upload/v1783746654/pexels-pkpexels-32888176_battih.jpg",
    alt: "Konark Sun Temple stone architecture, UNESCO World Heritage Site in Odisha, India",
    date: "11 July",
    slug: "konark-sun-temple-guide",
  },
];

export default function MoreBlogs() {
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
                    alt={blog.alt}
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
