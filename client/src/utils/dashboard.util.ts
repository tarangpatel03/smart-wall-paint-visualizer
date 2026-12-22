import type { DesignItem, DesignSort } from "@/types";

interface DesignFilters {
  query: string;
  sort: DesignSort;
  favouritesOnly: boolean;
}

export const filterDesigns = (
  designs: DesignItem[],
  { query, sort, favouritesOnly }: DesignFilters,
) => {
  const search = query.trim().toLowerCase();

  return designs
    .filter((design) => !search || design.title.toLowerCase().includes(search))
    .filter((design) => !favouritesOnly || design.isFavourite)
    .sort((a, b) => {
      if (sort === "newest") return b.savedOrder - a.savedOrder;
      if (sort === "oldest") return a.savedOrder - b.savedOrder;
      return a.title.localeCompare(b.title);
    });
};

export const getCountText = (shown: number, total: number) => {
  if (shown === total) return `${total} ${total === 1 ? "design" : "designs"}`;
  return `${shown} of ${total} designs`;
};
