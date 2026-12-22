export type UploadPhase = "idle" | "over" | "uploading" | "success" | "error";

export type UploadErrorKind = "type" | "size";

export interface UploadFile {
  name: string;
  // Size in bytes.
  size: number;
  // Null for the sample room, which has no real photo.
  previewUrl: string | null;
}

export interface UploadErrorCopy {
  title: string;
  getBody: (sizeLabel: string) => string;
}
