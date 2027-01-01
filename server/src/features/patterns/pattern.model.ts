import { model, Schema } from "mongoose";

import type { PatternData } from "./pattern.type.js";

const patternSchema = new Schema<PatternData>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    kind: { type: String, required: true, enum: ["motif", "wallpaper"] },
    style: {
      type: String,
      required: true,
      enum: ["Floral", "Geometric", "Stripes", "Texture", "Damask", "Kids"],
    },
    imageUrl: { type: String, required: true, trim: true },
    imagePublicId: { type: String },
    status: {
      type: String,
      enum: ["Active", "Draft", "Hidden"],
      default: "Active",
    },
  },
  { timestamps: true },
);

export const PatternModel = model<PatternData>("Pattern", patternSchema);
