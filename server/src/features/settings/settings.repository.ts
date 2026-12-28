import type { AppSettings } from "@shared";

import { SETTINGS_ID, SettingsModel } from "./settings.model.js";

export const findSettings = () =>
  SettingsModel.findById(SETTINGS_ID).lean().exec();

// Creates the document on the first save.
export const upsertSettings = (settings: AppSettings) =>
  SettingsModel.updateOne({ _id: SETTINGS_ID }, settings, {
    upsert: true,
  }).exec();
