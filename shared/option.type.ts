// The lists an admin manages.
export type OptionType = "brand" | "family" | "category" | "style";

// A list entry as the API sends it.
export interface ListOption {
  id: string;
  type: OptionType;
  name: string;
  // Colour families only.
  dotHex?: string;
}

// What an admin sends to add or change an entry.
export type SaveOptionRequest = Omit<ListOption, "id">;
