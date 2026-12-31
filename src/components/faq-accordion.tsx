"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";

import { FAQ_ITEMS, type FaqItem } from "@/lib/wordoptique-content";

export function FaqAccordion({
  items = FAQ_ITEMS,
  idPrefix = "faq",
}: {
  items?: readonly FaqItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setOpenIndex(null);
    }
  };

  return (
    <div className="mt-10 w-full" onKeyDown={handleKeyDown}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-trigger-${index + 1}`;
        const panelId = `${idPrefix}-panel-${index + 1}`;

        return (
          <div
            key={item.question}
            className={`mb-2 rounded-[8px] border bg-white transition-colors ${
              isOpen ? "border-[#0B3B6F]" : "border-[#E4E7EC]"
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-[16px] leading-6 font-semibold text-[#101828] ${
                  isOpen ? "pb-0" : ""
                }`}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-[#475467] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-6 pt-4 pb-5 text-[15px] leading-[1.6] text-[#475467]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
