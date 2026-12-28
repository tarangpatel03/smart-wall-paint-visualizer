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

// Saved designs only, newest save first. Walls are left out: they can be large.
export const findSavedProjects = (ownerId: string) =>
  ProjectModel.find({ owner: ownerId, savedAt: { $ne: null } })
    .sort({ savedAt: -1 })
    .select("-walls")
    .exec();

export const deleteOwnedProject = (id: string, ownerId: string) =>
  ProjectModel.findOneAndDelete({ _id: id, owner: ownerId }).exec();

// Any owner: a picture is only removed when nothing points at it.
export const isPictureUsed = async (publicId: string) =>
  (await ProjectModel.exists({
    $or: [{ imagePublicId: publicId }, { previewPublicId: publicId }],
  }).exec()) !== null;
