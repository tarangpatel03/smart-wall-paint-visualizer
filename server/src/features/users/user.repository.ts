import { UserModel } from "./user.model.js";
import type { User } from "./user.type.js";

export const findUserByEmail = (email: string) =>
  UserModel.findOne({ email: email.trim().toLowerCase() }).exec();

export const createUser = (data: User) => UserModel.create(data);
