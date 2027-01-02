import type { LibraryTab } from "@/types";

export interface LibraryTabsProps {
  tab: LibraryTab;
  favouriteCount: number;
  onChange: (tab: LibraryTab) => void;
}

const TAB_CLASSES =
  "flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-1 text-[13px] font-bold focus-visible:shadow-ring focus-visible:outline-none sm:flex-none sm:gap-2 sm:px-4 sm:text-[15px]";

export const LibraryTabs = ({
  tab,
  favouriteCount,
  onChange,
}: LibraryTabsProps) => (
  <div
    role="tablist"
    aria-label="Library views"
    className="flex flex-wrap items-center gap-1 sm:gap-2"
  >
    <button
      type="button"
      role="tab"
      aria-selected={tab === "all"}
      onClick={() => onChange("all")}
      className={`${TAB_CLASSES} cursor-pointer ${tab === "all" ? "bg-brand-600 text-white" : "bg-linen text-ink-soft hover:text-ink"}`}
    >
      All colours
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={tab === "favourites"}
      onClick={() => onChange("favourites")}
      className={`${TAB_CLASSES} cursor-pointer ${tab === "favourites" ? "bg-brand-600 text-white" : "bg-linen text-ink-soft hover:text-ink"}`}
    >
      My favourites
      <span
        className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-body-sm font-bold ${
          tab === "favourites"
            ? "bg-white/25 text-white"
            : "bg-surface text-ink-soft"
        }`}
      >
        {favouriteCount}
      </span>
    </button>
    <button
      type="button"
      role="tab"
      aria-selected={tab === "patterns"}
      onClick={() => onChange("patterns")}
      className={`${TAB_CLASSES} cursor-pointer ${tab === "patterns" ? "bg-brand-600 text-white" : "bg-linen text-ink-soft hover:text-ink"}`}
    >
      Patterns
    </button>
  </div>
);
