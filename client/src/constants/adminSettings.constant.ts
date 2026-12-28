import type { AppSettings } from "@shared";

import { APP_NAME } from "./app.constant";
import type { ImageFileTypeOption } from "@/types";

export const ADMIN_SETTINGS_TOAST_MS = 2600;

export const APP_NAME_MAX = 40;

export const MIN_UPLOAD_MB = 1;
export const MAX_UPLOAD_MB = 10;

// Same values as the server's defaults.
export const DEFAULT_APP_SETTINGS: AppSettings = {
  appName: APP_NAME,
  maxUploadMb: 10,
  allowedTypes: ["jpg", "png"],
  defaultFinish: "Matte",
};

export const IMAGE_FILE_TYPES: ImageFileTypeOption[] = [
  { value: "jpg", label: "JPG" },
  { value: "png", label: "PNG" },
  { value: "webp", label: "WebP" },
];
