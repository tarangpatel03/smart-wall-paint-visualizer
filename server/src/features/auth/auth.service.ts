import bcrypt from "bcryptjs";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import { signToken } from "../../common/utils/index.js";
import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserWithPasswordByEmail,
  type User,
} from "../users/index.js";
import type { PublicUser } from "./auth.type.js";
import type { LoginDto, RegisterDto } from "./dto/index.js";

const toPublicUser = (user: HydratedDocument<User>): PublicUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const withToken = (user: HydratedDocument<User>) => ({
  user: toPublicUser(user),
  token: signToken(user.id),
});

export const register = async ({ name, email, password }: RegisterDto) => {
  if (await findUserByEmail(email)) {
    throw new HttpError(409, "An account with this email already exists");
  }
  const passwordHash = await bcrypt.hash(password, 12);
  return withToken(
    await createUser({ name, email, passwordHash, role: "user" }),
  );
};

export const login = async ({ email, password }: LoginDto) => {
  const user = await findUserWithPasswordByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, "Invalid email or password");
  }
  return withToken(user);
};

export const getCurrentUser = async (userId: string) => {
  const user = await findUserById(userId);
  if (!user) throw new HttpError(401, "Not signed in");
  return toPublicUser(user);
};
