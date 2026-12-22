import type { ColourBrand, ColourCategory, ColourFamily } from "@shared";

import type { FinishName } from "./landing.type";
import type { TagFamily } from "./tag.type";

export type LibraryTab = "all" | "favourites";

export type LibrarySort = "name" | "name-desc" | "brand" | "lightest";

export type FilterGroup = "brand" | "category" | "finish" | "family";

export interface LibraryFilters {
  brand: ColourBrand | null;
  categories: ColourCategory[];
  finishes: FinishName[];
  families: ColourFamily[];
}

export interface LibrarySortOption {
  value: LibrarySort;
  label: string;
}

export interface ActiveFilter {
  group: FilterGroup;
  value: string;
  tag: TagFamily;
}

export interface NamedColour {
  name: string;
  code: string;
  hex: string;
}
