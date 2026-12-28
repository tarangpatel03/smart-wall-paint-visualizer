import type { AppSettings } from "@shared";
import { model, Schema } from "mongoose";

// Fixed id: there is only ever one settings document.
export const SETTINGS_ID = "app";

const settingsSchema = new Schema<AppSettings & { _id: string }>(
  {
    _id: { type: String, required: true },
    appName: { type: String, required: true, trim: true },
    maxUploadMb: { type: Number, required: true },
    allowedTypes: { type: [String], enum: ["jpg", "png", "webp"] },
    defaultFinish: {
      type: String,
      required: true,
      enum: ["Matte", "Satin", "Gloss"],
    },
  },
  { timestamps: true },
);

export const SettingsModel = model("Settings", settingsSchema);
