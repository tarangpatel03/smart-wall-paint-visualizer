import { HighlightWord, SectionHeading } from "@/components/ui";
import { COLOUR_FILTERS } from "@/constants";
import { useColourFilter } from "@/hooks";
import { ColourCard } from "./ColourCard";

export interface ColourLibrarySectionProps {
  selectedColourId: number;
  onSelectColour: (id: number) => void;
}

export const ColourLibrarySection = ({
  selectedColourId,
  onSelectColour,
}: ColourLibrarySectionProps) => {
  const { filter, colours, setFilter } = useColourFilter();

  return (
    <section
      id="colours"
      className="page-container py-10 reveal md:py-14 xl:py-16"
    >
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
        <SectionHeading
          eyebrow="Colour library"
          title={
            <>
              Real colours, always{" "}
              <HighlightWord tone="aqua">named</HighlightWord>
            </>
          }
          description="Every swatch shows its name and code, so you can find it in the shop. Pick one to try it on the wall above."
        />
        <div className="flex flex-wrap gap-2 md:justify-end">
          {COLOUR_FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`inline-flex h-11cursor-pointer items-center overflow-hidden rounded-[10px] pr-4 pl-0 text-body-sm font-semibold before:mr-2 before:w-3 before:self-stretch focus-visible:shadow-ring focus-visible:outline-none ${
                filter === option
                  ? "bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600)] before:bg-brand-600"
                  : "bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-line)] before:bg-field hover:bg-linen"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 xl:grid-cols-6 max-md:*:nth-[n+7]:hidden">
        {colours.map((colour) => (
          <ColourCard
            key={colour.id}
            colour={colour}
            isSelected={colour.id === selectedColourId}
            onSelect={onSelectColour}
          />
        ))}
      </div>
      <p className="mt-5 text-caption text-ink-muted">
        Check the code with your paint shop before you buy.
      </p>
    </section>
  );
};
