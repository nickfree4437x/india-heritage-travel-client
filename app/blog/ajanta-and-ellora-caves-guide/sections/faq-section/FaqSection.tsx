"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { faqs } from "./faqData";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white pt-0 pb-7 sm:pt-2 sm:pb-10 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-2 md:mb-3">
          <h2 className="text-[16px] sm:text-[20px] md:text-[22px] font-semibold text-[#2c2c2c] tracking-wide mb-2 md:mb-2">
            Ajanta &amp; Ellora Caves FAQ
          </h2>

          <p className="mt-1 text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-600 leading-relaxed font-light">
            Quick answers for planning a visit to Maharashtra&apos;s two
            UNESCO listed rock cut cave complexes.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border border-gray-200 rounded-md overflow-hidden transition-all duration-300 hover:border-[#AF956C]/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="w-full flex items-center justify-between text-left p-4 sm:p-5 bg-white hover:bg-[#faf8f5] transition-colors duration-300"
                >
                  <span className="text-[15px] sm:text-[16px] font-medium text-[#2c2c2c] pr-4">
                    {faq.question}
                  </span>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 text-[#AF956C] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-[#ece7de] bg-white">
                      <p className=" text-[12px] sm:text-[13px] md:text-[14.5px] text-gray-700 leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
