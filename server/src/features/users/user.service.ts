import type { PublicUser } from "@shared";
import type { HydratedDocument } from "mongoose";

import type { User } from "./user.type.js";

export const toPublicUser = (user: HydratedDocument<User>): PublicUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  favouriteColourIds: user.favouriteColourIds.map(String),
});
