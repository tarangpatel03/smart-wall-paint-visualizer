import { model, Schema } from "mongoose";

import type { ColourData } from "./colour.type.js";

const colourSchema = new Schema<ColourData>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true },
    hex: { type: String, required: true, uppercase: true, trim: true },
    // brand, family and categories are names from the options collection.
    brand: { type: String, required: true },
    family: { type: String, required: true },
    categories: { type: [String], default: [] },
    finishes: {
      type: [String],
      enum: ["Matte", "Satin", "Gloss"],
      default: [],
    },
    status: {
      type: String,
      enum: ["Active", "Draft", "Hidden"],
      default: "Active",
    },
  },
  { timestamps: true },
);

export const ColourModel = model<ColourData>("Colour", colourSchema);
