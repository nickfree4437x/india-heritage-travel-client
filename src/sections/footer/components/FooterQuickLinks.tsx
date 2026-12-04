
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { QuickLinkItem } from "../types/types";

const QUICK_LINKS: QuickLinkItem[] = [
  { name: "FAQ's", href: "/faq", isSection: false },
  {
    name: "Journeys",
    href: "/journeys",
    isSection: true,
    sectionId: "welcome-destination",
  },
  {
    name: "Festivals",
    href: "/festivals",
    isSection: true,
    sectionId: "festivals",
  },
  {
    name: "Travel Tips",
    href: "/travel-tips-for-india",
    isSection: false,
  },
  {
    name: "Visa Rules for India",
    href: "/visa-rules-for-india",
    isSection: false,
  },
] as const;

export default function FooterQuickLinks() {
  const pathname = usePathname();

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (pathname !== "/") return;

    const element = document.getElementById(sectionId);

    if (!element) return;

    event.preventDefault();

    const y =
      element.getBoundingClientRect().top +
      window.scrollY -
      80;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <h3 className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] text-white mb-5 sm:mb-6 text-center sm:text-left">
        Quick Links
      </h3>

      <ul className="flex flex-col text-[10px] font-extralight tracking-[0.15em] text-gray-200">
        {QUICK_LINKS.map((item) => {
          const href =
            item.isSection && item.sectionId
              ? `/#${item.sectionId}`
              : item.href;

          return (
            <li key={item.name}>
              <Link
                href={href}
                onClick={(event) => {
                  if (item.isSection && item.sectionId) {
                    handleSectionClick(
                      event,
                      item.sectionId
                    );
                  }
                }}
                className="
                  w-full
                  text-left
                  group
                  flex
                  items-center
                  gap-3
                  sm:gap-2
                  min-h-[40px]
                  cursor-pointer
                  transition-all
                  duration-500
                "
              >
                <span className="text-gray-200 text-[13px] group-hover:translate-x-1 transition-all duration-300">
                  ›
                </span>

                <span className="group-hover:text-gray-300 group-hover:underline transition-all duration-300">
                  {item.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
