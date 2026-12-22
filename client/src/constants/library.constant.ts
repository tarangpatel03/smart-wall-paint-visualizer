import type {
  FilterGroup,
  FinishName,
  LibraryBrand,
  LibraryCategory,
  LibraryColour,
  LibraryFamily,
  LibraryFilters,
  LibrarySortOption,
  TagFamily,
} from "@/types";

export const LIBRARY_PAGE_SIZE = 12;

export const LIBRARY_LOAD_MS = 900;

export const LIBRARY_MORE_MS = 700;

export const LIBRARY_TOAST_MS = 2600;

export const LIBRARY_BRANDS: LibraryBrand[] = [
  "Sherwin-Williams",
  "Behr",
  "Benjamin Moore",
];

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  "Living room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
];

export const LIBRARY_FINISHES: FinishName[] = ["Matte", "Satin", "Gloss"];

export const LIBRARY_FAMILIES: LibraryFamily[] = [
  "Reds",
  "Oranges",
  "Yellows",
  "Greens",
  "Blues",
  "Purples",
  "Neutrals",
];

// Dot colour shown inside a colour family tag.
export const FAMILY_DOT_HEX: Record<LibraryFamily, string> = {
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

const SW: LibraryBrand = "Sherwin-Williams";
const BR: LibraryBrand = "Behr";
const BM: LibraryBrand = "Benjamin Moore";

const ALL_FINISHES: FinishName[] = ["Matte", "Satin", "Gloss"];
const SOFT_FINISHES: FinishName[] = ["Matte", "Satin"];

// Name, code, hex, brand, family, rooms, finishes.
type ColourRow = [
  string,
  string,
  string,
  LibraryBrand,
  LibraryFamily,
  LibraryCategory[],
  FinishName[],
];

const COLOUR_ROWS: ColourRow[] = [
  [
    "Sage Mist",
    "SW 6204",
    "#A9C7C0",
    SW,
    "Greens",
    ["Living room", "Bedroom"],
    ALL_FINISHES,
  ],
  [
    "Dusty Blush",
    "BR 214",
    "#E3C9BE",
    BR,
    "Reds",
    ["Bedroom", "Bathroom"],
    ALL_FINISHES,
  ],
  [
    "Soft Butter",
    "SW 6385",
    "#E7D7A8",
    SW,
    "Yellows",
    ["Kitchen", "Living room"],
    ALL_FINISHES,
  ],
  [
    "Harbour Fog",
    "SW 7057",
    "#C9D5E3",
    SW,
    "Blues",
    ["Bedroom", "Bathroom"],
    SOFT_FINISHES,
  ],
  [
    "Plum Whisper",
    "BR 331",
    "#D9CCE3",
    BR,
    "Purples",
    ["Bedroom"],
    SOFT_FINISHES,
  ],
  [
    "Oat Field",
    "SW 6107",
    "#CDBFA6",
    SW,
    "Neutrals",
    ["Living room", "Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Fern",
    "SW 6178",
    "#B9C9A6",
    SW,
    "Greens",
    ["Kitchen", "Living room"],
    ALL_FINISHES,
  ],
  [
    "Apricot",
    "SW 6361",
    "#E8B7A0",
    SW,
    "Oranges",
    ["Kitchen", "Living room"],
    ALL_FINISHES,
  ],
  [
    "Seaglass",
    "SW 6470",
    "#B6D3CB",
    SW,
    "Greens",
    ["Bathroom", "Bedroom"],
    ALL_FINISHES,
  ],
  [
    "Morning Sky",
    "SW 6232",
    "#BCD2E3",
    SW,
    "Blues",
    ["Bedroom", "Bathroom"],
    ALL_FINISHES,
  ],
  [
    "Cloud Grey",
    "SW 7015",
    "#D6D3CE",
    SW,
    "Neutrals",
    ["Living room", "Bedroom", "Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Linen White",
    "SW 7013",
    "#EDE7DA",
    SW,
    "Neutrals",
    ["Living room", "Bedroom", "Kitchen", "Bathroom"],
    ALL_FINISHES,
  ],
  [
    "Terracotta Clay",
    "BR 118",
    "#C98B72",
    BR,
    "Oranges",
    ["Living room", "Kitchen"],
    SOFT_FINISHES,
  ],
  [
    "Rosewood",
    "BR 142",
    "#B8776F",
    BR,
    "Reds",
    ["Living room", "Bedroom"],
    SOFT_FINISHES,
  ],
  ["Cherry Cream", "BM 2090", "#E8B8B4", BM, "Reds", ["Bedroom"], ALL_FINISHES],
  [
    "Honey Glow",
    "BM 2152",
    "#E3C378",
    BM,
    "Yellows",
    ["Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Lemon Sorbet",
    "BR 305",
    "#F0E2A0",
    BR,
    "Yellows",
    ["Kitchen", "Bathroom"],
    ALL_FINISHES,
  ],
  [
    "Peach Sorbet",
    "BM 2166",
    "#F0C8A8",
    BM,
    "Oranges",
    ["Bedroom", "Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Olive Grove",
    "BM 1520",
    "#9AA37A",
    BM,
    "Greens",
    ["Living room", "Kitchen"],
    SOFT_FINISHES,
  ],
  [
    "Mint Tea",
    "BR 427",
    "#CFE0CC",
    BR,
    "Greens",
    ["Bathroom", "Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Eucalyptus",
    "SW 6441",
    "#8FAE9E",
    SW,
    "Greens",
    ["Bedroom", "Living room"],
    SOFT_FINISHES,
  ],
  [
    "Denim Day",
    "BM 1634",
    "#7E9BBD",
    BM,
    "Blues",
    ["Living room"],
    SOFT_FINISHES,
  ],
  [
    "Ice Blue",
    "BR 521",
    "#DCE8F0",
    BR,
    "Blues",
    ["Bathroom", "Bedroom"],
    ALL_FINISHES,
  ],
  ["Lagoon", "SW 6767", "#9CC4CF", SW, "Blues", ["Bathroom"], ALL_FINISHES],
  [
    "Lavender Haze",
    "BM 1420",
    "#C9B9DD",
    BM,
    "Purples",
    ["Bedroom"],
    ALL_FINISHES,
  ],
  [
    "Wild Orchid",
    "BR 349",
    "#B79BC9",
    BR,
    "Purples",
    ["Bedroom", "Living room"],
    SOFT_FINISHES,
  ],
  [
    "Warm Taupe",
    "BM 1593",
    "#BBA999",
    BM,
    "Neutrals",
    ["Living room", "Bedroom"],
    SOFT_FINISHES,
  ],
  [
    "Pebble",
    "BR 703",
    "#C4BDB2",
    BR,
    "Neutrals",
    ["Living room", "Kitchen"],
    ALL_FINISHES,
  ],
  [
    "Shell White",
    "BM 2127",
    "#F2EBE0",
    BM,
    "Neutrals",
    ["Bathroom", "Bedroom"],
    ALL_FINISHES,
  ],
  [
    "Stone Grey",
    "SW 7030",
    "#A9A39A",
    SW,
    "Neutrals",
    ["Living room"],
    SOFT_FINISHES,
  ],
  [
    "Pale Oak",
    "BM 1274",
    "#DCD0BE",
    BM,
    "Neutrals",
    ["Living room", "Kitchen", "Bedroom"],
    ALL_FINISHES,
  ],
  [
    "Coral Reef",
    "BR 187",
    "#E69A8A",
    BR,
    "Reds",
    ["Kitchen", "Living room"],
    ALL_FINISHES,
  ],
  [
    "Sunlit Straw",
    "SW 6380",
    "#EBDCA0",
    SW,
    "Yellows",
    ["Kitchen", "Living room"],
    SOFT_FINISHES,
  ],
  [
    "Duck Egg",
    "BM 2040",
    "#BFD9D8",
    BM,
    "Blues",
    ["Bathroom", "Bedroom"],
    ALL_FINISHES,
  ],
];

export const LIBRARY_COLOURS: LibraryColour[] = COLOUR_ROWS.map(
  ([name, code, hex, brand, family, rooms, finishes], id) => ({
    id,
    name,
    code,
    hex,
    brand,
    family,
    rooms,
    finishes,
  }),
);

export const LIBRARY_DISCLAIMER =
  "Colours on screen are a guide only. Test a sample in your room first.";
