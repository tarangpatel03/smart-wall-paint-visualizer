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
    // Plain JSON too, checked by saveDesignDto.
    trials: { type: Schema.Types.Mixed, default: () => [] },
    activeTrialId: { type: String, default: "" },
    previewUrl: { type: String, default: "" },
    previewPublicId: { type: String, default: "" },
    isFavourite: { type: Boolean, default: false },
    savedAt: { type: Date, default: null },
  },
  // minimize off: an empty wallColourIds object must survive saving.
  { timestamps: true, minimize: false },
);

export const ProjectModel = model<ProjectData>("Project", projectSchema);
