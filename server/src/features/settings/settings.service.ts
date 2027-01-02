import type { AppSettings } from "@shared";

import type { SaveSettingsDto } from "./dto/index.js";
import { findSettings, upsertSettings } from "./settings.repository.js";

// Used until an admin saves. The client has the same values while it loads.
const DEFAULT_SETTINGS: AppSettings = {
  appName: "Tonal",
  maxUploadMb: 10,
  allowedTypes: ["jpg", "png"],
  defaultFinish: "Matte",
};

export const getSettings = async (): Promise<AppSettings> => {
  const saved = await findSettings();
  if (!saved) return DEFAULT_SETTINGS;
  const { appName, maxUploadMb, allowedTypes, defaultFinish } = saved;
  return { appName, maxUploadMb, allowedTypes, defaultFinish };
};

export const saveSettings = async (
  dto: SaveSettingsDto,
): Promise<AppSettings> => {
  await upsertSettings(dto);
  return dto;
};
