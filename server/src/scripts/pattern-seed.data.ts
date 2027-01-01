import type { PatternData } from "../features/patterns/index.js";

// Tiles live in client/public/patterns.
const pattern = (
  file: string,
  name: string,
  kind: PatternData["kind"],
  style: PatternData["style"],
  description: string,
): PatternData => ({
  name,
  description,
  kind,
  style,
  imageUrl: `/patterns/${file}.svg`,
  status: "Active",
});

export const PATTERN_SEED: PatternData[] = [
  pattern("daisy", "Daisy", "motif", "Floral", "A single open daisy."),
  pattern("meadow", "Meadow", "wallpaper", "Floral", "Soft blooms and leaves."),
  pattern("diamond", "Diamond", "motif", "Geometric", "A framed diamond."),
  pattern("hexagon", "Honeycomb", "wallpaper", "Geometric", "Teal hexagons."),
  pattern("pinstripe", "Pinstripe", "motif", "Stripes", "Slim paired lines."),
  pattern("awning", "Awning", "wallpaper", "Stripes", "Wide blue stripes."),
  pattern("speckle", "Speckle", "motif", "Texture", "Scattered flecks."),
  pattern("linen", "Linen", "wallpaper", "Texture", "A warm woven cloth."),
  pattern("medallion", "Medallion", "motif", "Damask", "A classic ornament."),
  pattern(
    "heritage",
    "Heritage",
    "wallpaper",
    "Damask",
    "Gold damask on navy.",
  ),
  pattern("stars", "Stars", "motif", "Kids", "A scatter of stars."),
  pattern("clouds", "Clouds", "wallpaper", "Kids", "White clouds on sky blue."),
];
