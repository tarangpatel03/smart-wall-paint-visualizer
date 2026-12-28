import { model, Schema } from "mongoose";

import type { Activity } from "./activity.type.js";

const activitySchema = new Schema<Activity>(
  {
    kind: { type: String, required: true, enum: ["upload", "save", "join"] },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

activitySchema.index({ createdAt: -1 });

export const ActivityModel = model<Activity>("Activity", activitySchema);
