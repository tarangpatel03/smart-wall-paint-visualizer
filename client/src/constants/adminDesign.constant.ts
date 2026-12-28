import type { AdminDesignFilters, AdminDesignSort } from "@/types";

export const ALL_OWNERS = "All owners";

export const ADMIN_DESIGN_SORTS: AdminDesignSort[] = [
  "Newest first",
  "Owner A to Z",
];

export const EMPTY_ADMIN_DESIGN_FILTERS: AdminDesignFilters = {
  query: "",
  owner: ALL_OWNERS,
  sort: "Newest first",
};

export const ADMIN_DESIGN_GRID_CLASS =
  "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
