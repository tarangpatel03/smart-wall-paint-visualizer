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

export interface UploadErrorCopy {
  title: string;
  getBody: (sizeLabel: string) => string;
}
