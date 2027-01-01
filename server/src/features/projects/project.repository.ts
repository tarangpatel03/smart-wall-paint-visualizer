import type { Types } from "mongoose";

import type { User } from "../users/index.js";
import { ProjectModel } from "./project.model.js";
import type { ProjectData } from "./project.type.js";

export const insertProject = (
  data: Pick<
    ProjectData,
    | "owner"
    | "name"
    | "imageUrl"
    | "imagePublicId"
    | "imageWidth"
    | "imageHeight"
    | "walls"
  > &
    Partial<ProjectData>,
) => ProjectModel.create(data);

export const findOwnedProject = (id: string, ownerId: string) =>
  ProjectModel.findOne({ _id: id, owner: ownerId }).exec();

export const updateOwnedProject = (
  id: string,
  ownerId: string,
  changes: Partial<ProjectData>,
) =>
  ProjectModel.findOneAndUpdate({ _id: id, owner: ownerId }, changes, {
    returnDocument: "after",
  }).exec();

// Among the owner's saved designs, ignoring capitals. `exceptId` leaves out the one being renamed.
export const isNameTaken = async (
  ownerId: string,
  name: string,
  exceptId?: string,
) =>
  (await ProjectModel.exists({
    owner: ownerId,
    savedAt: { $ne: null },
    name,
    ...(exceptId && { _id: { $ne: exceptId } }),
  })
    .collation({ locale: "en", strength: 2 })
    .exec()) !== null;

// Saved designs only, newest save first. Walls are left out: they can be large.
export const findSavedProjects = (ownerId: string) =>
  ProjectModel.find({ owner: ownerId, savedAt: { $ne: null } })
    .sort({ savedAt: -1 })
    .select("-walls")
    .exec();

// Every user's saved designs. The owner is null when the account is gone.
export const findAllSavedProjects = () =>
  ProjectModel.find({ savedAt: { $ne: null } })
    .sort({ savedAt: -1 })
    .select("-walls")
    .populate<{
      owner: (Pick<User, "name" | "email"> & { _id: Types.ObjectId }) | null;
    }>("owner", "name email")
    .exec();

export const findOwnerTrials = async (ownerId: string) =>
  (await ProjectModel.find({ owner: ownerId }).select("trials").exec()).flatMap(
    (project) => project.trials,
  );

export const deleteOwnedProject = (id: string, ownerId: string) =>
  ProjectModel.findOneAndDelete({ _id: id, owner: ownerId }).exec();

// Owners without projects are not in the result.
export const countProjectsByOwner = () =>
  ProjectModel.aggregate<{ _id: Types.ObjectId; count: number }>([
    { $group: { _id: "$owner", count: { $sum: 1 } } },
  ]).exec();

// Any owner: a picture is only removed when nothing points at it.
export const isPictureUsed = async (publicId: string) =>
  (await ProjectModel.exists({
    $or: [{ imagePublicId: publicId }, { previewPublicId: publicId }],
  }).exec()) !== null;

// Any owner, any trial, any wall.
export const isPatternUsed = async (patternId: string) => {
  const patternIds = {
    $map: {
      input: { $objectToArray: { $ifNull: ["$trials.wallPatterns", {}] } },
      in: "$$this.v.patternId",
    },
  };
  const found = await ProjectModel.aggregate([
    { $unwind: "$trials" },
    { $match: { $expr: { $in: [patternId, patternIds] } } },
    { $limit: 1 },
    { $project: { _id: 1 } },
  ]).exec();
  return found.length > 0;
};

// Any owner, any trial: the shared colour, one wall's colour or a motif's colour.
export const isColourUsed = async (colourId: string) => {
  const wallColourIds = {
    $map: {
      input: { $objectToArray: "$trials.wallColourIds" },
      in: "$$this.v",
    },
  };
  // Trials saved before patterns have no wallPatterns.
  const motifColourIds = {
    $map: {
      input: { $objectToArray: { $ifNull: ["$trials.wallPatterns", {}] } },
      in: "$$this.v.colourId",
    },
  };
  const found = await ProjectModel.aggregate([
    { $unwind: "$trials" },
    {
      $match: {
        $expr: {
          $or: [
            { $eq: ["$trials.colourId", colourId] },
            { $in: [colourId, wallColourIds] },
            { $in: [colourId, motifColourIds] },
          ],
        },
      },
    },
    { $limit: 1 },
    { $project: { _id: 1 } },
  ]).exec();
  return found.length > 0;
};
