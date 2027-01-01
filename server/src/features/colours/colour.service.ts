import type { Colour } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import { findOwnerTrials, isColourUsed } from "../projects/index.js";
import {
  addFavouriteColour,
  removeFavouriteColour,
  toPublicUser,
  type User,
} from "../users/index.js";
import {
  activeColourExists,
  deleteColourById,
  findActiveColoursOr,
  findAllColours,
  insertColour,
  updateColourById,
} from "./colour.repository.js";
import type { ColourData } from "./colour.type.js";
import type { SaveColourDto } from "./dto/index.js";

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

const requireColour = (colour: HydratedDocument<ColourData> | null) => {
  if (!colour) throw new HttpError(404, "Colour not found");
  return colour;
};

// The unique index on code is the only one a colour can break.
const rejectTakenCode = (error: unknown): never => {
  if (error instanceof Error && "code" in error && error.code === 11000) {
    throw new HttpError(409, "Another colour already uses this brand code");
  }
  throw error;
};

// Active colours, plus hidden or draft ones the user's own designs still paint with.
export const listColours = async (userId: string) => {
  const trials = await findOwnerTrials(userId);
  const usedIds = trials.flatMap((trial) => [
    trial.colourId,
    ...Object.values(trial.wallColourIds),
    ...Object.values(trial.wallPatterns ?? {}).flatMap(
      (wall) => wall.colourId ?? [],
    ),
  ]);
  return (await findActiveColoursOr([...new Set(usedIds)])).map(toColour);
};

export const listAllColours = async () =>
  (await findAllColours()).map(toColour);

export const createColour = async (dto: SaveColourDto) =>
  toColour(await insertColour(dto).catch(rejectTakenCode));

export const updateColour = async (id: string, dto: SaveColourDto) =>
  toColour(
    requireColour(await updateColourById(id, dto).catch(rejectTakenCode)),
  );

// A colour used by a saved design is hidden and returned; an unused one is deleted (null).
export const removeColour = async (id: string) => {
  if (await isColourUsed(id)) {
    return toColour(
      requireColour(await updateColourById(id, { status: "Hidden" })),
    );
  }
  requireColour(await deleteColourById(id));
  return null;
};

export const addFavourite = async (userId: string, colourId: string) => {
  if (!(await activeColourExists(colourId))) {
    throw new HttpError(404, "Colour not found");
  }
  return toSignedInUser(await addFavouriteColour(userId, colourId));
};

// No colour check, so ids of removed or hidden colours can still be cleared.
export const removeFavourite = async (userId: string, colourId: string) =>
  toSignedInUser(await removeFavouriteColour(userId, colourId));
