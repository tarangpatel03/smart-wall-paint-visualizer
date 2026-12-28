import type { CreateProjectRequest } from "@shared";

// The photo as stored on Cloudinary, ready to become a project.
export type UploadedPhoto = Omit<CreateProjectRequest, "name">;

export type UploadPhase = "idle" | "over" | "uploading" | "success" | "error";

export type UploadErrorKind = "type" | "size" | "fail";

export interface UploadFile {
  name: string;
  // Size in bytes.
  size: number;
  // Null when the file was rejected before upload.
  previewUrl: string | null;
}

export interface UploadErrorDetails {
  // Size of the refused file, for example "12.4 MB".
  sizeLabel: string;
  // Allowed types, for example "JPG or PNG".
  typesText: string;
  maxUploadMb: number;
}

export interface UploadErrorCopy {
  title: string;
  getBody: (details: UploadErrorDetails) => string;
}
