import { Eraser, Hand } from "lucide-react";

import { BrushIcon, PolygonIcon } from "@/components/ui/icons";
import type { ToolHint, WallTool, WallToolOption } from "@/types";

export const WALL_TOOLS: WallToolOption[] = [
  { tool: "polygon", label: "Polygon", icon: PolygonIcon },
  { tool: "brush", label: "Brush", icon: BrushIcon },
  { tool: "eraser", label: "Eraser", icon: Eraser },
  { tool: "pan", label: "Pan", icon: Hand },
];

export const TOOL_HINTS: Record<WallTool, ToolHint> = {
  polygon: {
    title: "Polygon tool",
    text: "Tap each corner of the wall. Tap the clay point to close the shape.",
  },
  brush: {
    title: "Brush tool",
    text: "Paint over the wall. Use the size slider for tight corners.",
  },
  eraser: {
    title: "Eraser tool",
    text: "Drag over any painted area to remove it.",
  },
  pan: {
    title: "Pan tool",
    text: "Drag the photo to move around while zoomed in.",
  },
};

// Shown for a detected section, which can take in things that are not wall.
export const DETECTED_HINT: ToolHint = {
  title: "Detected section",
  text: "Painted too much, like a wood panel? Pick the Eraser and drag over it.",
};

export const EMPTY_CANVAS_HINT =
  "Use the polygon or brush tool to outline the wall you want to paint.";

export const BRUSH_SIZE_MIN = 8;

export const BRUSH_SIZE_MAX = 80;

export const BRUSH_SIZE_DEFAULT = 28;

// Width of the small masks that find which walls an eraser drag touches.
export const ERASE_TEST_WIDTH = 400;

export const ZOOM_MIN = 1;

export const ZOOM_MAX = 4;

export const ZOOM_STEP = 0.25;

// Visible dot size and invisible touch area of a selection point, in px.
export const POINT_VISIBLE_PX = 20;

export const POINT_TOUCH_PX = 44;

export const MIN_POLYGON_POINTS = 3;

export const WALL_NAME_MAX_LENGTH = 30;

export const WALL_COVERED_MESSAGE = "That area is already selected.";

// A new shape with this share of new pixels or less counts as already selected.
export const WALL_MIN_NEW_SHARE = 0.05;

export const CONTINUE_WARNING = "Select at least one section to continue";
