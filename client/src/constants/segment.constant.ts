// Class used by "Wall pixels only".
export const WALL_CLIP_LABEL = "wall";

// Friendly names for common ADE20K classes; others show their label capitalised.
export const SEGMENT_NAMES: Record<string, string> = {
  wall: "Wall",
  ceiling: "Ceiling",
  floor: "Floor",
  windowpane: "Window",
  door: "Door",
  painting: "Wall art",
  curtain: "Curtains",
  bed: "Bed",
  cabinet: "Cabinet",
  sofa: "Sofa",
  table: "Table",
  chair: "Chair",
  lamp: "Lamp",
  mirror: "Mirror",
  shelf: "Shelf",
  rug: "Rug",
  plant: "Plant",
  wardrobe: "Wardrobe",
  "chest of drawers": "Drawers",
  television: "TV",
};

// Colours of the detected areas on the photo, cycled per class.
export const SEGMENT_AREA_COLOURS = [
  "#4259b3",
  "#dd8460",
  "#4f9d69",
  "#c9a227",
  "#9b59b6",
  "#d0506e",
  "#2a9db5",
  "#8a6d4a",
];

// The overlay is drawn at most this big on its long side, for speed.
export const SEGMENT_OVERLAY_MAX_SIDE = 800;
