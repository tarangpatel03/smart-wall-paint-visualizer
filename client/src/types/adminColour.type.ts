import type { FinishName } from "./landing.type";
import type { LibraryBrand } from "./library.type";

export type AdminColourStatus = "Active" | "Draft" | "Hidden";

export type AdminColourTag = "Living Room" | "Bedroom" | "Kitchen" | "Accent";

export interface AdminColour {
  id: number;
  name: string;
  hex: string;
  code: string;
  brand: LibraryBrand;
  finishes: FinishName[];
  tags: AdminColourTag[];
  status: AdminColourStatus;
}

export type AdminColourForm = Omit<AdminColour, "id">;

export type AdminColourBrandFilter = LibraryBrand | "All brands";

export type AdminColourStatusFilter = AdminColourStatus | "All statuses";

export interface AdminColourFilters {
  query: string;
  brand: AdminColourBrandFilter;
  status: AdminColourStatusFilter;
}

// Which dialog is open. The form dialog edits the colour with editId, or adds one when editId is null.
export type AdminColourDialog =
  | { type: "form"; editId: number | null }
  | { type: "delete"; editId: number }
  | null;
