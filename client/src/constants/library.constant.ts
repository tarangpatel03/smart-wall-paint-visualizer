import type { ColourBrand, ColourCategory, ColourFamily } from "@shared";

import type {
  FilterGroup,
  FinishName,
  LibraryFilters,
  LibrarySortOption,
  TagFamily,
} from "@/types";

export const LIBRARY_PAGE_SIZE = 12;

export const LIBRARY_TOAST_MS = 2600;

export const LIBRARY_BRANDS: ColourBrand[] = [
  "Sherwin-Williams",
  "Behr",
  "Benjamin Moore",
];

export const LIBRARY_CATEGORIES: ColourCategory[] = [
  "Living room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
];

export const LIBRARY_FINISHES: FinishName[] = ["Matte", "Satin", "Gloss"];

export const LIBRARY_FAMILIES: ColourFamily[] = [
  "Reds",
  "Oranges",
  "Yellows",
  "Greens",
  "Blues",
  "Purples",
  "Neutrals",
];

// Dot colour shown inside a colour family tag.
export const FAMILY_DOT_HEX: Record<ColourFamily, string> = {
  Reds: "#D9776B",
  Oranges: "#E8A074",
  Yellows: "#E7D08A",
  Greens: "#9DBF9A",
  Blues: "#8FB3D9",
  Purples: "#B9A5D6",
  Neutrals: "#CDBFA6",
};

// Tag tint per filter group, so a tag shows which group it belongs to.
export const FILTER_TAG_FAMILY: Record<FilterGroup, TagFamily> = {
  brand: "oat",
  category: "peach",
  finish: "sky",
  family: "lilac",
};

export const EMPTY_FILTERS: LibraryFilters = {
  brand: null,
  categories: [],
  finishes: [],
  families: [],
};

export const LIBRARY_SORT_OPTIONS: LibrarySortOption[] = [
  { value: "name", label: "Name A to Z" },
  { value: "name-desc", label: "Name Z to A" },
  { value: "brand", label: "Brand" },
  { value: "lightest", label: "Lightest first" },
];

export const LIBRARY_DISCLAIMER =
  "Colours on screen are a guide only. Test a sample in your room first.";
