import type { ColourCategory, ColourStatus } from "@shared";

import { LIBRARY_BRANDS } from "./library.constant";
import type {
  AdminColourBrandFilter,
  AdminColourFilters,
  AdminColourForm,
  AdminColourStatusFilter,
  TagFamily,
} from "@/types";

export const ADMIN_COLOURS_TOAST_MS = 2600;
export const ADMIN_COLOUR_DELETE_ERROR =
  "Couldn't remove the colour. Try again.";

// Same limits as the server.
export const ADMIN_COLOUR_NAME_MAX = 60;
export const ADMIN_COLOUR_CODE_MAX = 20;

export const ADMIN_COLOUR_TAG_FAMILY: Record<ColourCategory, TagFamily> = {
  "Living room": "sky",
  Bedroom: "rose",
  Kitchen: "butter",
  Bathroom: "aqua",
};

export const ADMIN_COLOUR_STATUS_FAMILY: Record<ColourStatus, TagFamily> = {
  Active: "eucalyptus",
  Draft: "butter",
  Hidden: "oat",
};

export const ALL_BRANDS: AdminColourBrandFilter = "All brands";
export const ALL_STATUSES: AdminColourStatusFilter = "All statuses";

export const ADMIN_COLOUR_BRAND_FILTERS: AdminColourBrandFilter[] = [
  ALL_BRANDS,
  ...LIBRARY_BRANDS,
];
export const ADMIN_COLOUR_STATUS_FILTERS: AdminColourStatusFilter[] = [
  ALL_STATUSES,
  "Active",
  "Draft",
  "Hidden",
];

export const EMPTY_ADMIN_COLOUR_FILTERS: AdminColourFilters = {
  query: "",
  brand: ALL_BRANDS,
  status: ALL_STATUSES,
};

export const ADMIN_COLOUR_HEX_PRESETS = [
  "#A9C7C0",
  "#E3C9BE",
  "#E7D7A8",
  "#C9D5E3",
  "#D9CCE3",
  "#EBC6C9",
];

export const EMPTY_ADMIN_COLOUR_FORM: AdminColourForm = {
  name: "",
  hex: "#A9C7C0",
  code: "",
  brand: "Sherwin-Williams",
  family: null,
  finishes: ["Matte", "Satin"],
  categories: [],
  status: "Active",
};

// Table columns from large screens up. The tags column only shows from xl.
export const ADMIN_COLOUR_GRID_CLASS =
  "lg:grid lg:grid-cols-[minmax(150px,2fr)_88px_minmax(100px,1.3fr)_minmax(130px,1.5fr)_84px_88px] lg:items-center lg:gap-4 xl:grid-cols-[minmax(180px,2.2fr)_96px_minmax(120px,1.2fr)_minmax(130px,1.5fr)_minmax(130px,1.5fr)_90px_92px]";
