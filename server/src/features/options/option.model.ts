import { model, Schema } from "mongoose";

import type { OptionData } from "./option.type.js";

const optionSchema = new Schema<OptionData>(
  {
    type: {
      type: String,
      required: true,
      enum: ["brand", "family", "category", "style"],
    },
    name: { type: String, required: true, trim: true },
    dotHex: { type: String, uppercase: true, trim: true },
  },
  { timestamps: true },
);

// Strength 2 ignores case, so "Behr" and "behr" cannot both exist.
optionSchema.index(
  { type: 1, name: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } },
);

export const OptionModel = model<OptionData>("Option", optionSchema);
