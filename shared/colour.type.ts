// Brand, family and category are names from the admin's lists.
export type ColourBrand = string;

export type ColourFamily = string;

// Rooms the colour works well in. Also used for the Category filter.
export type ColourCategory = string;

export type ColourFinish = "Matte" | "Satin" | "Gloss";

export type ColourStatus = "Active" | "Draft" | "Hidden";

// A paint colour as the API sends it.
export interface Colour {
  id: string;
  name: string;
  code: string;
  hex: string;
  brand: ColourBrand;
  family: ColourFamily;
  categories: ColourCategory[];
  finishes: ColourFinish[];
  status: ColourStatus;
}

// What an admin sends to add or change a colour.
export type SaveColourRequest = Omit<Colour, "id">;
