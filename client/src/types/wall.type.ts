import type { ComponentType } from "react";

import type { IconProps } from "./icon.type";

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

export interface ViewState {
  zoom: number;
  panX: number;
  panY: number;
}
