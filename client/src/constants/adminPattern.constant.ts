import type { ImageFileType, PatternKind, PatternStyle } from "@shared";

import { ALL_STATUSES } from "./adminColour.constant";
import { PATTERN_STYLE_ALL, PATTERN_STYLE_OPTIONS } from "./paint.constant";
import type {
  AdminPatternFilters,
  AdminPatternForm,
  AdminPatternKindFilter,
} from "@/types";

export const ALL_KINDS: AdminPatternKindFilter = "All types";

export const PATTERN_KIND_LABELS: Record<PatternKind, AdminPatternKindFilter> =
  {
    motif: "Motif",
    wallpaper: "Wallpaper",
  };

export const ADMIN_PATTERN_KIND_FILTERS: AdminPatternKindFilter[] = [
  ALL_KINDS,
  "Motif",
  "Wallpaper",
];

export const PATTERN_KINDS: PatternKind[] = ["motif", "wallpaper"];

export const PATTERN_STYLES = PATTERN_STYLE_OPTIONS.filter(
  (style): style is PatternStyle => style !== PATTERN_STYLE_ALL,
);

export const EMPTY_ADMIN_PATTERN_FILTERS: AdminPatternFilters = {
  query: "",
  kind: ALL_KINDS,
  style: PATTERN_STYLE_ALL,
  status: ALL_STATUSES,
};

export const EMPTY_ADMIN_PATTERN_FORM: AdminPatternForm = {
  name: "",
  description: "",
  kind: "motif",
  style: "Floral",
  status: "Active",
  imageUrl: "",
  file: null,
  previewUrl: "",
};

// Same limits as the server.
export const ADMIN_PATTERN_NAME_MAX = 60;
export const ADMIN_PATTERN_DESCRIPTION_MAX = 200;

// What the upload signature allows, whatever the room photo settings say.
export const PATTERN_FILE_TYPES: ImageFileType[] = ["png", "webp", "jpg"];

export const ADMIN_PATTERN_UPLOAD_ERROR =
  "Couldn't upload the image. Try again.";

export const ADMIN_PATTERN_DELETE_ERROR =
  "Couldn't remove the pattern. Try again.";

// Sample wall and print colours of the repeat preview.
export const PATTERN_PREVIEW_WALL = "#E7D7A8";
export const PATTERN_PREVIEW_PRINT = "#2C3F8F";

// Table columns from large screens up.
export const ADMIN_PATTERN_GRID_CLASS =
  "lg:grid lg:grid-cols-[minmax(200px,3fr)_100px_100px_84px_88px] lg:items-center lg:gap-4";
