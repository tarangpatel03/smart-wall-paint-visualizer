import type { Pattern } from "@shared";
import type { HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import {
  createSignedUpload,
  destroyPicture,
} from "../../common/utils/index.js";
import { requireOptions } from "../options/index.js";
import { findOwnerTrials, isPatternUsed } from "../projects/index.js";
import {
  addFavouritePattern,
  removeFavouritePattern,
  toSignedInUser,
} from "../users/index.js";
import { PATTERN_FOLDER } from "./pattern.constant.js";
import {
  activePatternExists,
  deletePatternById,
  findActivePatternsOr,
  findAllPatterns,
  findPatternById,
  insertPattern,
  updatePatternById,
} from "./pattern.repository.js";
import type { PatternData } from "./pattern.type.js";
import type { SavePatternDto } from "./dto/index.js";

const toPattern = (pattern: HydratedDocument<PatternData>): Pattern => ({
  id: pattern.id,
  name: pattern.name,
  description: pattern.description,
  kind: pattern.kind,
  style: pattern.style,
  imageUrl: pattern.imageUrl,
  status: pattern.status,
});

const requirePattern = (pattern: HydratedDocument<PatternData> | null) => {
  if (!pattern) throw new HttpError(404, "Pattern not found");
  return pattern;
};

// The unique index on name is the only one a pattern can break.
const rejectTakenName = (error: unknown): never => {
  if (error instanceof Error && "code" in error && error.code === 11000) {
    throw new HttpError(409, "Another pattern already uses this name");
  }
  throw error;
};

// Never fails the request: at worst a picture stays in Cloudinary.
const removePicture = async (publicId: string | undefined) => {
  if (publicId) await destroyPicture(publicId).catch(console.error);
};

export const createPatternUploadSignature = () =>
  createSignedUpload(PATTERN_FOLDER, 1024);

export const listAllPatterns = async () =>
  (await findAllPatterns()).map(toPattern);

export const createPattern = async (dto: SavePatternDto) => {
  if (!dto.imagePublicId) throw new HttpError(400, "Upload an image");
  await requireOptions([{ type: "style", name: dto.style }]);
  return toPattern(await insertPattern(dto).catch(rejectTakenName));
};

export const updatePattern = async (id: string, dto: SavePatternDto) => {
  const current = requirePattern(await findPatternById(id));
  if (!dto.imagePublicId && dto.imageUrl !== current.imageUrl) {
    throw new HttpError(400, "Invalid image");
  }
  await requireOptions([{ type: "style", name: dto.style }]);
  // Saved designs keep a print colour for motifs only.
  if (dto.kind !== current.kind && (await isPatternUsed(id))) {
    throw new HttpError(409, "A saved design uses this pattern's current kind");
  }
  const updated = requirePattern(
    await updatePatternById(id, dto).catch(rejectTakenName),
  );
  if (dto.imagePublicId && dto.imagePublicId !== current.imagePublicId) {
    await removePicture(current.imagePublicId);
  }
  return toPattern(updated);
};

// A pattern used by a saved design is hidden and returned; an unused one is deleted (null).
export const removePattern = async (id: string) => {
  if (await isPatternUsed(id)) {
    return toPattern(
      requirePattern(await updatePatternById(id, { status: "Hidden" })),
    );
  }
  const removed = requirePattern(await deletePatternById(id));
  await removePicture(removed.imagePublicId);
  return null;
};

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
