import type { ActivityKind } from "@shared";
import type { Types } from "mongoose";

export interface Activity {
  kind: ActivityKind;
  user: Types.ObjectId;
  // The project's name at that moment. Empty for "join".
  subject: string;
  createdAt: Date;
}

export interface Session {
  _id: string;
  user: Types.ObjectId;
  startedAt: Date;
  lastSeenAt: Date;
}
