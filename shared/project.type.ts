import type { ColourFinish } from "./colour.type.js";

// A position on the photo in percent (0 to 100) of its width and height.
export interface Point {
  x: number;
  y: number;
}

export type WallKind = "polygon" | "brush" | "segment";

// One eraser drag over a wall.
export interface EraseStroke {
  points: Point[];
  // Eraser width in percent of the photo width.
  size: number;
  // Brush strokes the wall had then; later strokes paint over the erased spot.
  strokeCount: number;
}

export interface Wall {
  id: string;
  // Wall number shown in the list and on the canvas tag.
  no: number;
  name: string;
  kind: WallKind;
  // Corner points for a polygon wall.
  points: Point[];
  // Brush strokes for a brush wall. Each stroke is a list of points.
  strokes: Point[][];
  // Brush width in percent of the photo width.
  brushSize: number;
  // Detected class: the area a segment wall paints, or the clip of a polygon/brush wall (null = no clip).
  label: string | null;
  isHidden: boolean;
  erased?: EraseStroke[];
  // Shapes of areas merged into this one.
  parts?: WallShape[];
}

// The drawn shape of a wall, without its identity.
export type WallShape = Pick<
  Wall,
  "kind" | "points" | "strokes" | "brushSize" | "label" | "erased"
>;

// How one wall's paint looks.
export interface WallSettings {
  opacity: number;
  brightness: number;
  finish: ColourFinish;
}

// The pattern on one wall.
export interface WallPattern {
  patternId: string;
  // Print colour, for motifs only.
  colourId?: string;
  // Percent of the default tile size.
  size: number;
  // Degrees.
  rotation: number;
  // Top-left, top-right, bottom-right, bottom-left, in percent of the photo.
  corners: [Point, Point, Point, Point];
}

// One colour try-out of a room.
export interface PaintTrial {
  id: string;
  name: string;
  // One colour for every wall, used when dual-tone is off. "" means unpainted,
  // here and in wallColourIds.
  colourId: string;
  // Colour per wall id, used when dual-tone is on.
  wallColourIds: Record<string, string>;
  isDualTone: boolean;
  selectedWallId: string;
  // Used by walls without their own entry in wallSettings.
  opacity: number;
  brightness: number;
  finish: ColourFinish;
  wallSettings?: Record<string, WallSettings>;
  // Pattern per wall id; walls without an entry are plain paint.
  wallPatterns?: Record<string, WallPattern>;
}

// A room photo with its walls, as the API sends it.
export interface Project {
  id: string;
  name: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  walls: Wall[];
  // Empty until the design is first saved.
  trials: PaintTrial[];
  activeTrialId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectRequest {
  name?: string;
  imageUrl: string;
  imagePublicId: string;
  imageWidth: number;
  imageHeight: number;
}

export interface SaveDesignRequest {
  trials: PaintTrial[];
  activeTrialId: string;
  // Painted picture of the active trial, already uploaded to Cloudinary.
  previewUrl: string;
  previewPublicId: string;
}

// A saved design as the Dashboard lists it.
export interface ProjectSummary {
  id: string;
  name: string;
  previewUrl: string;
  // Colours of the active trial.
  colourIds: string[];
  isFavourite: boolean;
  savedAt: string;
}

// A saved design as the admin list shows it.
export interface AdminDesign extends ProjectSummary {
  owner: { id: string; name: string; email: string };
}

// At least one field is required.
export interface UpdateProjectRequest {
  name?: string;
  isFavourite?: boolean;
}

// Everything the browser needs for a signed upload straight to Cloudinary.
export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  signature: string;
  // Signed upload fields, sent to Cloudinary exactly as given.
  params: Record<string, string>;
}
