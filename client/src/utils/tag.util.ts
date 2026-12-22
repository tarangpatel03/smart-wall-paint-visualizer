import type { HighlightTone, TagFamily } from "@/types";

// Full class names are written out so Tailwind can find them. Do not build them from strings.
export interface TagFamilyClasses {
  tag: string;
  tile: string;
  edge: string;
  edgeWide: string;
  chipStrip: string;
  fanCard: string;
  fanBlock: string;
  ink: string;
}

export const TAG_FAMILY_CLASSES: Record<TagFamily, TagFamilyClasses> = {
  oat: {
    tag: "bg-oat text-oat-ink before:bg-oat-strip",
    tile: "bg-oat text-oat-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-oat-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-oat-strip)]",
    chipStrip: "before:bg-oat-strip",
    fanCard: "bg-oat text-oat-ink",
    fanBlock: "bg-oat-strip",
    ink: "text-oat-ink",
  },
  butter: {
    tag: "bg-butter text-butter-ink before:bg-butter-strip",
    tile: "bg-butter text-butter-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-butter-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-butter-strip)]",
    chipStrip: "before:bg-butter-strip",
    fanCard: "bg-butter text-butter-ink",
    fanBlock: "bg-butter-strip",
    ink: "text-butter-ink",
  },
  peach: {
    tag: "bg-peach text-peach-ink before:bg-peach-strip",
    tile: "bg-peach text-peach-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-peach-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-peach-strip)]",
    chipStrip: "before:bg-peach-strip",
    fanCard: "bg-peach text-peach-ink",
    fanBlock: "bg-peach-strip",
    ink: "text-peach-ink",
  },
  rose: {
    tag: "bg-rose text-rose-ink before:bg-rose-strip",
    tile: "bg-rose text-rose-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-rose-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-rose-strip)]",
    chipStrip: "before:bg-rose-strip",
    fanCard: "bg-rose text-rose-ink",
    fanBlock: "bg-rose-strip",
    ink: "text-rose-ink",
  },
  lilac: {
    tag: "bg-lilac text-lilac-ink before:bg-lilac-strip",
    tile: "bg-lilac text-lilac-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-lilac-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-lilac-strip)]",
    chipStrip: "before:bg-lilac-strip",
    fanCard: "bg-lilac text-lilac-ink",
    fanBlock: "bg-lilac-strip",
    ink: "text-lilac-ink",
  },
  sky: {
    tag: "bg-sky text-sky-ink before:bg-sky-strip",
    tile: "bg-sky text-sky-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-sky-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-sky-strip)]",
    chipStrip: "before:bg-sky-strip",
    fanCard: "bg-sky text-sky-ink",
    fanBlock: "bg-sky-strip",
    ink: "text-sky-ink",
  },
  aqua: {
    tag: "bg-aqua text-aqua-ink before:bg-aqua-strip",
    tile: "bg-aqua text-aqua-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-aqua-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-aqua-strip)]",
    chipStrip: "before:bg-aqua-strip",
    fanCard: "bg-aqua text-aqua-ink",
    fanBlock: "bg-aqua-strip",
    ink: "text-aqua-ink",
  },
  eucalyptus: {
    tag: "bg-eucalyptus text-eucalyptus-ink before:bg-eucalyptus-strip",
    tile: "bg-eucalyptus text-eucalyptus-ink",
    edge: "shadow-[inset_3px_0_0_var(--color-eucalyptus-strip)]",
    edgeWide: "shadow-[inset_4px_0_0_var(--color-eucalyptus-strip)]",
    chipStrip: "before:bg-eucalyptus-strip",
    fanCard: "bg-eucalyptus text-eucalyptus-ink",
    fanBlock: "bg-eucalyptus-strip",
    ink: "text-eucalyptus-ink",
  },
};

export const HIGHLIGHT_FILL_CLASSES: Record<HighlightTone, string> = {
  butter: "fill-butter",
  peach: "fill-peach",
  rose: "fill-rose",
  aqua: "fill-aqua",
  brand: "fill-brand-200",
};
