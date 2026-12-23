import { model, Schema } from "mongoose";

import type { ProjectData } from "./project.type.js";

const projectSchema = new Schema<ProjectData>(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, required: true },
    imageWidth: { type: Number, required: true },
    imageHeight: { type: Number, required: true },
    // Plain JSON: saveWallsDto, the only writer, checks the full shape.
    walls: { type: Schema.Types.Mixed, default: () => [] },
  },
  { timestamps: true },
);

export const ProjectModel = model<ProjectData>("Project", projectSchema);
