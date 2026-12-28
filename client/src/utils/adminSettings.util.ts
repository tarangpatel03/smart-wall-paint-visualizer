import type { AppSettings } from "@shared";

import { MAX_UPLOAD_MB, MIN_UPLOAD_MB } from "@/constants";
import type { AdminSettingsErrors, AdminSettingsForm } from "@/types";

// A whole number inside the limits.
const isValidUploadSize = (value: string) => {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return false;
  const size = Number(trimmed);
  return size >= MIN_UPLOAD_MB && size <= MAX_UPLOAD_MB;
};

export const toSettingsForm = ({
  maxUploadMb,
  ...settings
}: AppSettings): AdminSettingsForm => ({
  ...settings,
  maxSizeMb: String(maxUploadMb),
});

// Only the fields that are wrong have a key.
export const getAdminSettingsErrors = (
  form: AdminSettingsForm,
): AdminSettingsErrors => ({
  ...(!form.appName.trim() && { appName: "Give the app a name." }),
  ...(!isValidUploadSize(form.maxSizeMb) && {
    maxSizeMb: `Enter a whole number from ${MIN_UPLOAD_MB} to ${MAX_UPLOAD_MB}.`,
  }),
  ...(form.allowedTypes.length === 0 && {
    allowedTypes: "Choose at least one file type.",
  }),
});
