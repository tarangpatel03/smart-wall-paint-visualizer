import type { UserRole } from "@shared";
import type { Types } from "mongoose";

export interface User {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  favouriteColourIds: Types.ObjectId[];
  favouritePatternIds: Types.ObjectId[];
  createdAt: Date;
}
