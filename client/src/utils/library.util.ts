import type { Colour } from "@shared";

import { FILTER_TAG_FAMILY } from "@/constants";
import type {
  ActiveFilter,
  LibraryFilters,
  LibrarySort,
  LibraryTab,
} from "@/types";

export interface LibraryQuery {
  tab: LibraryTab;
  favouriteIds: string[];
  search: string;
  filters: LibraryFilters;
  sort: LibrarySort;
}

const toChannels = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

export const hexToRgb = (hex: string) => toChannels(hex).join(", ");

const getLightness = (hex: string) => {
  const [red, green, blue] = toChannels(hex);
  return 0.299 * red + 0.587 * green + 0.114 * blue;
};

const SORTERS: Record<LibrarySort, (a: Colour, b: Colour) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  brand: (a, b) =>
    a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name),
  lightest: (a, b) => getLightness(b.hex) - getLightness(a.hex),
};

export const toggleValue = <T>(list: T[], value: T) =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

export const queryColours = (colours: Colour[], query: LibraryQuery) => {
  const search = query.search.trim().toLowerCase();
  const { brand, categories, finishes, families } = query.filters;
  return colours
    .filter(
      (colour) =>
        (query.tab === "all" || query.favouriteIds.includes(colour.id)) &&
        (brand === null || colour.brand === brand) &&
        (categories.length === 0 ||
          categories.some((category) =>
            colour.categories.includes(category),
          )) &&
        (finishes.length === 0 ||
          finishes.some((finish) => colour.finishes.includes(finish))) &&
        (families.length === 0 || families.includes(colour.family)) &&
        (search === "" ||
          colour.name.toLowerCase().includes(search) ||
          colour.code.toLowerCase().includes(search) ||
          colour.hex.toLowerCase().includes(search)),
    )
    .sort(SORTERS[query.sort]);
};

export const getActiveFilters = (filters: LibraryFilters): ActiveFilter[] => [
  ...(filters.brand
    ? [
        {
          group: "brand" as const,
          value: filters.brand,
          tag: FILTER_TAG_FAMILY.brand,
        },
      ]
    : []),
  ...filters.categories.map((value) => ({
    group: "category" as const,
    value,
    tag: FILTER_TAG_FAMILY.category,
  })),
  ...filters.finishes.map((value) => ({
    group: "finish" as const,
    value,
    tag: FILTER_TAG_FAMILY.finish,
  })),
  ...filters.families.map((value) => ({
    group: "family" as const,
    value,
    tag: FILTER_TAG_FAMILY.family,
  })),
];

export const formatColourCount = (shown: number, total: number) =>
  shown === total
    ? `${total} ${total === 1 ? "colour" : "colours"}`
    : `Showing ${shown} of ${total} colours`;
