import { LIBRARY_BRANDS, LIBRARY_FINISHES } from "./library.constant";
import type {
  AdminColour,
  AdminColourBrandFilter,
  AdminColourFilters,
  AdminColourForm,
  AdminColourStatus,
  AdminColourStatusFilter,
  AdminColourTag,
  TagFamily,
} from "@/types";

export const ADMIN_COLOURS_LOAD_MS = 900;
export const ADMIN_COLOURS_TOAST_MS = 2600;
export const ADMIN_COLOURS_TOTAL = 128;

export const ADMIN_COLOUR_FINISHES = LIBRARY_FINISHES;
export const ADMIN_COLOUR_BRANDS = LIBRARY_BRANDS;

export const ADMIN_COLOUR_TAGS: AdminColourTag[] = [
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Accent",
];

export const ADMIN_COLOUR_TAG_FAMILY: Record<AdminColourTag, TagFamily> = {
  "Living Room": "sky",
  Bedroom: "rose",
  Kitchen: "butter",
  Accent: "peach",
};

export const ADMIN_COLOUR_STATUS_FAMILY: Record<AdminColourStatus, TagFamily> =
  {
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
  finishes: ["Matte", "Satin"],
  tags: [],
  status: "Active",
};

export const ADMIN_COLOURS: AdminColour[] = [
  {
    id: 1,
    name: "Sage Mist",
    hex: "#A9C7C0",
    code: "SW 6204",
    brand: "Sherwin-Williams",
    finishes: ["Matte", "Satin", "Gloss"],
    tags: ["Bedroom", "Living Room"],
    status: "Active",
  },
  {
    id: 2,
    name: "Dusty Blush",
    hex: "#E3C9BE",
    code: "BR 214",
    brand: "Behr",
    finishes: ["Matte", "Satin"],
    tags: ["Bedroom", "Accent"],
    status: "Active",
  },
  {
    id: 3,
    name: "Cloud Nine",
    hex: "#F1EEE9",
    code: "BM 001",
    brand: "Benjamin Moore",
    finishes: ["Matte", "Satin"],
    tags: ["Living Room", "Kitchen"],
    status: "Active",
  },
  {
    id: 4,
    name: "Warm Linen",
    hex: "#EADFCB",
    code: "BR 102",
    brand: "Behr",
    finishes: ["Matte", "Satin", "Gloss"],
    tags: ["Living Room"],
    status: "Draft",
  },
  {
    id: 5,
    name: "Soft Butter",
    hex: "#E7D7A8",
    code: "SW 6385",
    brand: "Sherwin-Williams",
    finishes: ["Matte", "Satin"],
    tags: ["Kitchen", "Accent"],
    status: "Active",
  },
  {
    id: 6,
    name: "Harbour Fog",
    hex: "#C9D5E3",
    code: "SW 7057",
    brand: "Sherwin-Williams",
    finishes: ["Matte"],
    tags: ["Bedroom"],
    status: "Hidden",
  },
  {
    id: 7,
    name: "Plum Whisper",
    hex: "#D9CCE3",
    code: "BR 331",
    brand: "Behr",
    finishes: ["Matte", "Satin"],
    tags: ["Accent"],
    status: "Draft",
  },
  {
    id: 8,
    name: "Rosewater",
    hex: "#EBC6C9",
    code: "BM 108",
    brand: "Benjamin Moore",
    finishes: ["Satin", "Gloss"],
    tags: ["Bedroom", "Accent"],
    status: "Active",
  },
];

// Table columns from large screens up. The tags column only shows from xl.
export const ADMIN_COLOUR_GRID_CLASS =
  "lg:grid lg:grid-cols-[minmax(150px,2fr)_88px_minmax(100px,1.3fr)_minmax(130px,1.5fr)_84px_88px] lg:items-center lg:gap-4 xl:grid-cols-[minmax(180px,2.2fr)_96px_minmax(120px,1.2fr)_minmax(130px,1.5fr)_minmax(130px,1.5fr)_90px_92px]";
