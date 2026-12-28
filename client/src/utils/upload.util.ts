import type { AppSettings, ImageFileType } from "@shared";

import { IMAGE_FILE_TYPES, IMAGE_MIME_TYPES } from "@/constants";
import type { UploadErrorKind } from "@/types";

const BYTES_PER_MB = 1024 * 1024;

export const formatFileSize = (bytes: number) =>
  `${(bytes / BYTES_PER_MB).toFixed(1)} MB`;

// Example: "3.1 of 5.0 MB".
export const getUploadedLabel = (bytes: number, percent: number) =>
  `${((bytes * percent) / 100 / BYTES_PER_MB).toFixed(1)} of ${formatFileSize(bytes)}`;

// Example: "JPG, PNG or WebP".
export const getFileTypesText = (types: ImageFileType[]) =>
  new Intl.ListFormat("en-GB", { type: "disjunction" }).format(
    IMAGE_FILE_TYPES.filter(({ value }) => types.includes(value)).map(
      ({ label }) => label,
    ),
  );

export const validateImageFile = (
  file: File,
  { allowedTypes, maxUploadMb }: AppSettings,
): UploadErrorKind | null => {
  if (!allowedTypes.some((type) => IMAGE_MIME_TYPES[type] === file.type))
    return "type";
  if (file.size > maxUploadMb * BYTES_PER_MB) return "size";
  return null;
};
