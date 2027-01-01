import type { AdminUser, PublicUser } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import { countProjectsByOwner } from "../projects/index.js";
import { findUsers } from "./user.repository.js";
import type { User } from "./user.type.js";

export const toPublicUser = (user: HydratedDocument<User>): PublicUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  favouriteColourIds: user.favouriteColourIds.map(String),
  favouritePatternIds: user.favouritePatternIds.map(String),
});

// For updates of the signed-in user: no document means the account is gone.
export const toSignedInUser = (user: HydratedDocument<User> | null) => {
  if (!user) throw new HttpError(401, "Not signed in");
  return toPublicUser(user);
};

export const listUsers = async (): Promise<AdminUser[]> => {
  const [users, counts] = await Promise.all([
    findUsers(),
    countProjectsByOwner(),
  ]);
  const countByOwner = new Map(
    counts.map(({ _id, count }) => [String(_id), count]),
  );
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
    projectCount: countByOwner.get(user.id) ?? 0,
  }));
};
