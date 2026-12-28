import type { ColourFinish } from "./colour.type.js";

export type ImageFileType = "jpg" | "png" | "webp";

// App-wide settings an admin can change. Public: never put secrets here.
export interface AppSettings {
  appName: string;
  maxUploadMb: number;
  // At least one.
  allowedTypes: ImageFileType[];
  // Finish a new design starts with.
  defaultFinish: ColourFinish;
}
