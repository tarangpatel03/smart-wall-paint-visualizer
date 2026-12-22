import type { FinishName } from "./landing.type";

export type AdminFileType = "jpg" | "png" | "webp" | "heic";

export interface AdminSettings {
  appName: string;
  // Kept as text so the field can hold what the admin types, then checked on save.
  maxSizeMb: string;
  allowedTypes: AdminFileType[];
  defaultFinish: FinishName;
}

export interface AdminFileTypeOption {
  value: AdminFileType;
  label: string;
}
