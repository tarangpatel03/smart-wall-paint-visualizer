import type { AppSettings, Pattern } from "@shared";

import {
  ALL_KINDS,
  ALL_STATUSES,
  IMAGE_MIME_TYPES,
  PATTERN_FILE_TYPES,
  PATTERN_KIND_LABELS,
  PATTERN_STYLE_ALL,
} from "@/constants";
import type {
  AdminPatternErrors,
  AdminPatternFilters,
  AdminPatternForm,
} from "@/types";
import { validateImageFile } from "./upload.util";

export const filterAdminPatterns = (
  patterns: Pattern[],
  filters: AdminPatternFilters,
) => {
  const query = filters.query.trim().toLowerCase();

  return patterns.filter(
    (pattern) =>
      `${pattern.name} ${pattern.description}`.toLowerCase().includes(query) &&
      (filters.kind === ALL_KINDS ||
        PATTERN_KIND_LABELS[pattern.kind] === filters.kind) &&
      (filters.style === PATTERN_STYLE_ALL ||
        pattern.style === filters.style) &&
      (filters.status === ALL_STATUSES || pattern.status === filters.status),
  );
};

// Why a picked file cannot be a pattern image.
export const getPatternFileError = (file: File, settings: AppSettings) => {
  const error = validateImageFile(file, {
    ...settings,
    allowedTypes: PATTERN_FILE_TYPES,
  });
  if (error === "type") return "Choose a PNG, WebP or JPG image.";
  if (error === "size")
    return `Images can be up to ${settings.maxUploadMb} MB.`;
};

// Only the fields that are wrong have a key.
export const getAdminPatternErrors = (
  form: AdminPatternForm,
): AdminPatternErrors => ({
  ...(!form.name.trim() && { name: "Give this pattern a name." }),
  ...(!form.description.trim() && { description: "Add a short description." }),
  ...(!form.style && { style: "Choose a style." }),
  ...(!form.previewUrl && { image: "Choose an image." }),
  // A motif is printed from its transparency, which a JPG does not have.
  ...(form.kind === "motif" &&
    form.file?.type === IMAGE_MIME_TYPES.jpg && {
      image: "A motif needs a PNG or WebP with transparency.",
    }),
});
