// A position on the photo in percent (0 to 100) of its width and height.
export interface Point {
  x: number;
  y: number;
}

export type WallKind = "polygon" | "brush" | "segment";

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
}

// A room photo with its walls, as the API sends it.
export interface Project {
  id: string;
  name: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  walls: Wall[];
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

// Everything the browser needs for a signed upload straight to Cloudinary.
export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  signature: string;
  // Signed upload fields, sent to Cloudinary exactly as given.
  params: Record<string, string>;
}
