export type CompareMode = "before" | "compare" | "after";

export type PaintStatus =
  "idle" | "saving" | "saved" | "saveFailed" | "downloaded" | "downloadFailed";

export type ColourListFilter = "all" | "favourites";

// A pattern tile's RGBA pixels, full size first, then halved down to one pixel.
export interface PatternTile {
  levels: { width: number; height: number; data: Uint8ClampedArray }[];
}

// What the paint engine needs to paint one wall.
export interface PaintSettings {
  hex: string;
  // 0 to 100.
  opacity: number;
  // -20 to 20.
  brightness: number;
  // Highlight strength from the finish, 0 to 1.
  sheen: number;
}

export interface PreparedWall {
  id: string;
  mask: Uint8ClampedArray;
}

// The photo's pixels and what the engine needs per wall, at one painting size.
export interface PreparedPhoto {
  width: number;
  height: number;
  base: Uint8ClampedArray;
  lum: Float32Array;
  // Average light of all walls together.
  mean: number;
  walls: PreparedWall[];
}

// A pattern on one wall, ready to draw.
export interface PaintPattern {
  sample: (x: number, y: number, out: number[]) => void;
  // Canvas width, to turn a pixel index into x and y.
  width: number;
  // Print colour of a motif; left out for a wallpaper, which uses the tile's own colours.
  printHex?: string;
}
