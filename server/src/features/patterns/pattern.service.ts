import type { Pattern } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import { findOwnerTrials } from "../projects/index.js";
import {
  addFavouritePattern,
  removeFavouritePattern,
  toSignedInUser,
} from "../users/index.js";
import {
  activePatternExists,
  findActivePatternsOr,
} from "./pattern.repository.js";
import type { PatternData } from "./pattern.type.js";

const toPattern = (pattern: HydratedDocument<PatternData>): Pattern => ({
  id: pattern.id,
  name: pattern.name,
  description: pattern.description,
  kind: pattern.kind,
  style: pattern.style,
  imageUrl: pattern.imageUrl,
  status: pattern.status,
});

// Active patterns, plus hidden or draft ones the user's own designs still use.
export const listPatterns = async (userId: string) => {
  const trials = await findOwnerTrials(userId);
  const usedIds = trials.flatMap((trial) =>
    Object.values(trial.wallPatterns ?? {}).map((wall) => wall.patternId),
  );
  return (await findActivePatternsOr([...new Set(usedIds)])).map(toPattern);
};

export const addFavourite = async (userId: string, patternId: string) => {
  if (!(await activePatternExists(patternId))) {
    throw new HttpError(404, "Pattern not found");
  }
  return toSignedInUser(await addFavouritePattern(userId, patternId));
};

// No pattern check, so ids of removed or hidden patterns can still be cleared.
export const removeFavourite = async (userId: string, patternId: string) =>
  toSignedInUser(await removeFavouritePattern(userId, patternId));
