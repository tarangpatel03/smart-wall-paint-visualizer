import type { ProjectSummary } from "@shared";

import { DESIGN_CARD_TINTS } from "@/constants";
import type { DesignSort } from "@/types";

interface DesignFilters {
  query: string;
  sort: DesignSort;
  favouritesOnly: boolean;
}

export const filterDesigns = (
  designs: ProjectSummary[],
  { query, sort, favouritesOnly }: DesignFilters,
) => {
  const search = query.trim().toLowerCase();

  return designs
    .filter((design) => !search || design.name.toLowerCase().includes(search))
    .filter((design) => !favouritesOnly || design.isFavourite)
    .sort((a, b) => {
      // ISO dates sort as text.
      if (sort === "newest") return b.savedAt.localeCompare(a.savedAt);
      if (sort === "oldest") return a.savedAt.localeCompare(b.savedAt);
      return a.name.localeCompare(b.name);
    });
};

export const getCountText = (shown: number, total: number) => {
  if (shown === total) return `${total} ${total === 1 ? "design" : "designs"}`;
  return `${shown} of ${total} designs`;
};

// "Saved 16 Dec", with the year when it is not this year.
export const getSavedLabel = (savedAt: string) => {
  const date = new Date(savedAt);
  const isThisYear = date.getFullYear() === new Date().getFullYear();
  return `Saved ${date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: isThisYear ? undefined : "numeric",
  })}`;
};

// The same design always gets the same card colour.
export const getCardTint = (id: string) =>
  DESIGN_CARD_TINTS[
    [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) %
      DESIGN_CARD_TINTS.length
  ];

// A small version of the saved picture, resized by Cloudinary.
export const getThumbnailUrl = (url: string) =>
  url.replace("/upload/", "/upload/c_fill,w_600,h_300/q_auto/f_auto/");

// The saved picture, converted to PNG by Cloudinary.
export const getPngUrl = (url: string) =>
  url.replace("/upload/", "/upload/f_png/");
