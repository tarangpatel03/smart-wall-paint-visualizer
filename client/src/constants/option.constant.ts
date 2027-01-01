import type { OptionType } from "@shared";

export const OPTION_LIST_LABELS: Record<OptionType, string> = {
  brand: "Brands",
  family: "Colour families",
  category: "Category tags",
  style: "Styles",
};

// The lists each admin page manages.
export const COLOUR_OPTION_TYPES: OptionType[] = [
  "brand",
  "family",
  "category",
];
export const PATTERN_OPTION_TYPES: OptionType[] = ["style"];

// Same limit as the server.
export const OPTION_NAME_MAX = 30;

export const DEFAULT_DOT_HEX = "#CDBFA6";
