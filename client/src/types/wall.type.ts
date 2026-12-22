import type { ComponentType } from "react";

import type { IconProps } from "./icon.type";

export interface Point {
  x: number;
  y: number;
}

export type WallTool = "polygon" | "brush" | "eraser" | "pan";

export interface WallToolOption {
  tool: WallTool;
  label: string;
  icon: ComponentType<IconProps>;
}

export interface ToolHint {
  title: string;
  text: string;
}

export type WallKind = "polygon" | "brush";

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
  brushSize: number;
  isHidden: boolean;
}

export interface ViewState {
  zoom: number;
  panX: number;
  panY: number;
}
