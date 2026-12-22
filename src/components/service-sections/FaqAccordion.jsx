"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/ui/Icons";

/**
 * Accessible FAQ accordion allowing one item open at a time.
 * @param {{ faqs?: Array<{ question: string, answer: string }> }} props
 */
export function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs?.length) return null;

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-extrabold text-navy">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-xs"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-navy transition-colors hover:bg-light-blue/50 sm:text-base"
              >
                <span>{faq.question}</span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
