import { model, Schema } from "mongoose";

import type { ColourData } from "./colour.type.js";

const colourSchema = new Schema<ColourData>(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, trim: true },
    hex: { type: String, required: true, uppercase: true, trim: true },
    brand: {
      type: String,
      required: true,
      enum: ["Sherwin-Williams", "Behr", "Benjamin Moore"],
    },
    family: {
      type: String,
      required: true,
      enum: [
        "Reds",
        "Oranges",
        "Yellows",
        "Greens",
        "Blues",
        "Purples",
        "Neutrals",
      ],
    },
    categories: {
      type: [String],
      enum: ["Living room", "Bedroom", "Kitchen", "Bathroom"],
      default: [],
    },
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
