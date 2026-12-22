import { isValidObjectId } from "mongoose";

import { UserModel } from "./user.model.js";
import type { User } from "./user.type.js";

export const findUserByEmail = (email: string) =>
  UserModel.findOne({ email: email.trim().toLowerCase() }).exec();

export const findUserWithPasswordByEmail = (email: string) =>
  UserModel.findOne({ email: email.trim().toLowerCase() })
    .select("+passwordHash")
    .exec();

export const findUserById = async (id: string) =>
  isValidObjectId(id) ? UserModel.findById(id).exec() : null;

export const createUser = (data: User) => UserModel.create(data);
