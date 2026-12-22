import type { Colour } from "@shared";

// A colour as stored in the database. The API adds id from _id.
export type ColourData = Omit<Colour, "id">;
