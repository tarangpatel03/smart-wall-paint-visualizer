import type {
  FilterGroup,
  FinishName,
  LibraryFilters,
  LibrarySortOption,
  TagFamily,
} from "@/types";

export const LIBRARY_PAGE_SIZE = 12;

export const LIBRARY_FINISHES: FinishName[] = ["Matte", "Satin", "Gloss"];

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
