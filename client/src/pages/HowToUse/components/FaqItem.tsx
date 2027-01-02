import { ChevronDown } from "lucide-react";

import type { FaqEntry } from "@/types";

export interface FaqItemProps {
  entry: FaqEntry;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

export const FaqItem = ({ entry, isOpen, onToggle }: FaqItemProps) => {
  const panelId = `faq-${entry.id}`;

  return (
    <div
      className={`overflow-hidden rounded-2xl bg-surface shadow-sm ${isOpen ? "shadow-[inset_5px_0_0_var(--color-brand-600),var(--shadow-sm)]" : ""}`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(entry.id)}
          className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-[15px] leading-[22px] font-bold text-ink focus-visible:shadow-ring focus-visible:outline-none md:text-body"
        >
          <span>{entry.question}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-[22px] flex-none text-brand-700 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      {/* Always rendered: the row goes 0fr to 1fr so it can slide; invisible hides it when closed. */}
      <div
        id={panelId}
        role="region"
        className={`grid ease-out motion-safe:transition-[grid-template-rows,visibility] motion-safe:duration-250 ${isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-body text-ink-soft md:pr-14">
            {entry.answer}
          </p>
        </div>
      </div>
    </div>
  );
};
