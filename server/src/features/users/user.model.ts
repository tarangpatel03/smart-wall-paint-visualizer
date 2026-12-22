import { model, Schema } from "mongoose";

import type { User } from "./user.type.js";

const userSchema = new Schema<User>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Hidden from queries unless asked for with .select('+passwordHash').
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    favouriteColourIds: {
      type: [{ type: Schema.Types.ObjectId, ref: "Colour" }],
      default: [],
    },
  },
  { timestamps: true },
);

export const UserModel = model<User>("User", userSchema);
