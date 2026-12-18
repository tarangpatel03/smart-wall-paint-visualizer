import { HighlightWord } from '@/components/ui/HighlightWord'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { COLOUR_FILTERS } from '@/constants/landing.constant'
import { useColourFilter } from '@/hooks/useColourFilter'
import { ColourCard } from '@/pages/Landing/components/ColourCard'

export interface ColourLibrarySectionProps {
  selectedColourId: number
  onSelectColour: (id: number) => void
}

export const ColourLibrarySection = ({ selectedColourId, onSelectColour }: ColourLibrarySectionProps) => {
  const { filter, colours, setFilter } = useColourFilter()

  return (
    <section id="colours" className="page-container py-16 md:py-20 xl:py-24">
      <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
        <SectionHeading
          eyebrow="Colour library"
          title={
            <>
              Real colours, always <HighlightWord tone="aqua">named</HighlightWord>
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
              className={`inline-flex h-9 cursor-pointer items-center overflow-hidden rounded-[10px] pr-4 pl-0 text-body-sm font-semibold before:mr-2 before:w-3 before:self-stretch focus-visible:shadow-ring focus-visible:outline-none ${
                filter === option
                  ? 'bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600)] before:bg-brand-600'
                  : 'bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-line)] before:bg-field hover:bg-linen'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 xl:grid-cols-6">
        {colours.map((colour) => (
          <ColourCard
            key={colour.id}
            colour={colour}
            isSelected={colour.id === selectedColourId}
            onSelect={onSelectColour}
          />
        ))}
      </div>
      <p className="mt-5 text-caption text-ink-muted">Sample colours and codes are shown for illustration.</p>
    </section>
  )
}
