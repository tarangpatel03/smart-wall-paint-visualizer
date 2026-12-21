import { HighlightWord } from '@/components/ui/HighlightWord'

export const LibraryHero = () => (
  <section className="flex flex-col gap-2">
    <h1 className="font-display text-h3 md:text-h2">
      Colour <HighlightWord tone="butter">Library</HighlightWord>
    </h1>
    <p className="max-w-[640px] text-body-lg text-ink-soft">
      Browse every shade, from calm neutrals to bold accents. Save the ones you love and use them in your next project.
    </p>
  </section>
)
