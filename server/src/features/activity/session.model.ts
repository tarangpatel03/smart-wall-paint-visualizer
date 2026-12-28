import { model, Schema } from "mongoose";

import type { Session } from "./activity.type.js";

const SESSION_KEEP_SECONDS = 90 * 24 * 60 * 60;

const sessionSchema = new Schema<Session>({
  _id: { type: String, required: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  startedAt: { type: Date, required: true },
  lastSeenAt: { type: Date, required: true },
});

sessionSchema.index({ user: 1, lastSeenAt: -1 });
// MongoDB removes old sessions by itself.
sessionSchema.index(
  { lastSeenAt: 1 },
  { expireAfterSeconds: SESSION_KEEP_SECONDS },
);

export const SessionModel = model<Session>("Session", sessionSchema);
