import type { Colour } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import {
  addFavouriteColour,
  removeFavouriteColour,
  toPublicUser,
  type User,
} from "../users/index.js";
import { activeColourExists, findActiveColours } from "./colour.repository.js";
import type { ColourData } from "./colour.type.js";

const toColour = (colour: HydratedDocument<ColourData>): Colour => ({
  id: colour.id,
  name: colour.name,
  code: colour.code,
  hex: colour.hex,
  brand: colour.brand,
  family: colour.family,
  categories: colour.categories,
  finishes: colour.finishes,
  status: colour.status,
});

const toSignedInUser = (user: HydratedDocument<User> | null) => {
  if (!user) throw new HttpError(401, "Not signed in");
  return toPublicUser(user);
};

export const listActiveColours = async () =>
  (await findActiveColours()).map(toColour);

export const addFavourite = async (userId: string, colourId: string) => {
  if (!(await activeColourExists(colourId))) {
    throw new HttpError(404, "Colour not found");
  }
  return toSignedInUser(await addFavouriteColour(userId, colourId));
};

// No colour check, so ids of removed or hidden colours can still be cleared.
export const removeFavourite = async (userId: string, colourId: string) =>
  toSignedInUser(await removeFavouriteColour(userId, colourId));
