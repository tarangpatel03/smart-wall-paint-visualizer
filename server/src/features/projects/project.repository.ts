import type { Wall } from "@shared";

import { ProjectModel } from "./project.model.js";
import type { ProjectData } from "./project.type.js";

export const insertProject = (
  data: Omit<ProjectData, "createdAt" | "updatedAt">,
) => ProjectModel.create(data);

export const findOwnedProject = (id: string, ownerId: string) =>
  ProjectModel.findOne({ _id: id, owner: ownerId }).exec();

export const updateOwnedProjectWalls = (
  id: string,
  ownerId: string,
  walls: Wall[],
) =>
  ProjectModel.findOneAndUpdate(
    { _id: id, owner: ownerId },
    { walls },
    { returnDocument: "after" },
  ).exec();
