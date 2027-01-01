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

// Newest first.
export const findUsers = () => UserModel.find().sort({ createdAt: -1 }).exec();

export const createUser = (
  data: Omit<User, "favouriteColourIds" | "favouritePatternIds" | "createdAt">,
) => UserModel.create(data);

export const addFavouritePattern = (userId: string, patternId: string) =>
  UserModel.findByIdAndUpdate(
    userId,
    { $addToSet: { favouritePatternIds: patternId } },
    { returnDocument: "after" },
  ).exec();

export const removeFavouritePattern = (userId: string, patternId: string) =>
  UserModel.findByIdAndUpdate(
    userId,
    { $pull: { favouritePatternIds: patternId } },
    { returnDocument: "after" },
  ).exec();

export const addFavouriteColour = (userId: string, colourId: string) =>
  UserModel.findByIdAndUpdate(
    userId,
    { $addToSet: { favouriteColourIds: colourId } },
    { returnDocument: "after" },
  ).exec();

export const removeFavouriteColour = (userId: string, colourId: string) =>
  UserModel.findByIdAndUpdate(
    userId,
    { $pull: { favouriteColourIds: colourId } },
    { returnDocument: "after" },
  ).exec();
