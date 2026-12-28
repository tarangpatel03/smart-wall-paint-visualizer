import type { DesignSortOption, TagFamily } from "@/types";

export const DESIGN_CARD_TINTS: TagFamily[] = [
  "aqua",
  "rose",
  "butter",
  "sky",
  "lilac",
  "eucalyptus",
  "peach",
];

export const DESIGN_UPDATE_ERROR = "Couldn't update the design. Try again.";

export const DESIGN_DUPLICATE_ERROR =
  "Couldn't duplicate the design. Try again.";

export const DESIGN_DELETE_ERROR = "Couldn't delete the design. Try again.";

export const DESIGN_DOWNLOAD_ERROR = "Couldn't download the image. Try again.";

// Dots shown on a card; a dual-tone room can use more colours than fit.
export const DESIGN_MAX_DOTS = 5;

export const DESIGN_SORT_OPTIONS: DesignSortOption[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name A to Z" },
];

export const TOAST_DURATION_MS = 4500;

export const DASHBOARD_SUBLINES = {
  loading: "Getting your designs ready…",
  empty: "Let us paint your first room. It only takes a few minutes.",
  default:
    "Here are your saved designs. Open one to keep painting, or start a new room.",
} as const;
