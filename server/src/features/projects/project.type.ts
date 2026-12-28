import type { PaintTrial, Wall } from "@shared";
import type { Types } from "mongoose";

// A project as stored in the database. The API adds id from _id and drops owner and publicId.
export interface ProjectData {
  owner: Types.ObjectId;
  name: string;
  imageUrl: string;
  imagePublicId: string;
  imageWidth: number;
  imageHeight: number;
  walls: Wall[];
  trials: PaintTrial[];
  activeTrialId: string;
  previewUrl: string;
  previewPublicId: string;
  isFavourite: boolean;
  // Null until the design is first saved.
  savedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
