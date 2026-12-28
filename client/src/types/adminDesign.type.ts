export type AdminDesignSort = "Newest first" | "Owner A to Z";

export interface AdminDesignFilters {
  query: string;
  // An owner's name, or "All owners".
  owner: string;
  sort: AdminDesignSort;
}
