import type { AppSettings, ImageFileType } from "@shared";

export interface AdminSettingsForm extends Omit<AppSettings, "maxUploadMb"> {
  // Kept as text so the field can hold what the admin types, then checked on save.
  maxSizeMb: string;
}

// One message per wrong field.
export type AdminSettingsErrors = Partial<
  Record<"appName" | "maxSizeMb" | "allowedTypes", string>
>;

export interface ImageFileTypeOption {
  value: ImageFileType;
  label: string;
}
