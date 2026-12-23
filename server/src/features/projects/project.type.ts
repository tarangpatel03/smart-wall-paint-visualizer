import type { Wall } from "@shared";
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
  createdAt: Date;
  updatedAt: Date;
}
