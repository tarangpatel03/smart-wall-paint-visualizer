import type {
  ColourBrand,
  ColourFamily,
  ColourStatus,
  SaveColourRequest,
} from "@shared";

export interface AdminColourForm extends Omit<SaveColourRequest, "family"> {
  // Null until the admin picks one.
  family: ColourFamily | null;
}

export interface AdminColourErrors {
  name?: string;
  hex?: string;
  code?: string;
  brand?: string;
  family?: string;
  finishes?: string;
}

export type AdminColourBrandFilter = ColourBrand | "All brands";

export type AdminColourStatusFilter = ColourStatus | "All statuses";

export interface AdminColourFilters {
  query: string;
  brand: AdminColourBrandFilter;
  status: AdminColourStatusFilter;
}

// Which dialog is open. The form dialog edits the colour with editId, or adds one when editId is null.
export type AdminColourDialog =
  | { type: "form"; editId: string | null }
  | { type: "delete"; editId: string }
  | null;
