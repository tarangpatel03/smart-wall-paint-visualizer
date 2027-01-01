import type { OptionType } from "@shared";

import type { OptionData } from "../features/options/index.js";

const options = (type: OptionType, names: string[]): OptionData[] =>
  names.map((name) => ({ type, name }));

const family = (name: string, dotHex: string): OptionData => ({
  type: "family",
  name,
  dotHex,
});

export const OPTION_SEED: OptionData[] = [
  ...options("brand", ["Sherwin-Williams", "Behr", "Benjamin Moore"]),
  family("Reds", "#D9776B"),
  family("Oranges", "#E8A074"),
  family("Yellows", "#E7D08A"),
  family("Greens", "#9DBF9A"),
  family("Blues", "#8FB3D9"),
  family("Purples", "#B9A5D6"),
  family("Neutrals", "#CDBFA6"),
  ...options("category", ["Living room", "Bedroom", "Kitchen", "Bathroom"]),
  ...options("style", [
    "Floral",
    "Geometric",
    "Stripes",
    "Texture",
    "Damask",
    "Kids",
  ]),
];
