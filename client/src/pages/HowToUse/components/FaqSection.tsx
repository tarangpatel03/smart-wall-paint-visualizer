import { HighlightWord } from "@/components/ui";
import { HOW_TO_FAQS, HOW_TO_OPEN_FAQ_IDS } from "@/constants";
import { useFaqAccordion } from "@/hooks";
import { FaqItem } from "./FaqItem";

export const FaqSection = () => {
  const { openIds, toggle } = useFaqAccordion(HOW_TO_OPEN_FAQ_IDS);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="grid scroll-mt-6 items-start gap-5 xl:grid-cols-[320px_1fr] xl:gap-12"
    >
      <div className="flex flex-col gap-2.5">
        <h2 id="faq-title" className="font-display text-h3">
          Questions, <HighlightWord tone="aqua">answered</HighlightWord>
        </h2>
        <p className="text-body text-ink-soft">
          The quick answers to what people ask most.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {HOW_TO_FAQS.map((entry) => (
          <FaqItem
            key={entry.id}
            entry={entry}
            isOpen={openIds.includes(entry.id)}
            onToggle={toggle}
          />
        ))}
      </div>
    </section>
  );
};
