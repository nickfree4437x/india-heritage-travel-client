
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { faqs } from "./faqData";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full bg-white py-4 md:py-6 pb-10 md:pb-12 scroll-mt-20"
      aria-labelledby="faq-heading"
      id="faqs"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-2 md:mb-3">
          <h2
            id="faq-heading"
            className="text-[16px] sm:text-[20px] md:text-[22px] tracking-wide font-semibold text-[#2c2c2c]"
          >
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            const questionId = `faq-question-${index}`;

            return (
              <div
                key={index}
                className="border border-gray-200 rounded-md overflow-hidden transition-all duration-300"
              >
                {/* Question Button */}
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="w-full flex items-center justify-between text-left p-4 bg-white hover:bg-[#faf8f5] transition-colors duration-300"
                >
                  <span className="text-[14px] sm:text-[15px] text-[#2c2c2c] pr-4">
                    {faq.question}
                  </span>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 text-[#AF956C] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Answer Panel */}
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pt-4 border-t border-[#ece7de]">
                      <p className="text-[12px] sm:text-[13px] text-gray-700 leading-relaxed text-justify font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 bg-[#faf8f5] rounded-md p-6 sm:p-8">
          <h3 className="text-[14px] sm:text-[16px] font-semibold text-[#2c2c2c] mb-2">
            Plan Your Ancient Indian Port Cities Heritage Tour
          </h3>

          <p className="leading-relaxed text-[12px] sm:text-[13px] md:text-[13px] text-gray-700 font-light text-justify mb-3 md:mb-4">
            Discover India's maritime heritage through a personalised journey
            to historic port sites such as Lothal, Pattanam, Arikamedu and
            Tamralipta. Explore their history alongside the cultural
            attractions of Ahmedabad, Kochi, Puducherry and Bengal with a
            thoughtfully planned private itinerary.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-[#AF956C] px-6 py-2 md:py-2.5 text-[12px] sm:text-[13px] font-light text-white transition-colors duration-300 hover:bg-[#9d8157]"
          >
            Plan Your Heritage Journey
          </Link>
        </div>
      </div>
    </section>
  );
}
