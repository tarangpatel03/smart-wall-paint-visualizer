import { createHash } from "node:crypto";
import type { Project, UploadSignature, Wall } from "@shared";
import { Types, type HydratedDocument } from "mongoose";

import { env } from "../../common/config/index.js";
import { HttpError } from "../../common/errors/index.js";
import type { CreateProjectDto } from "./dto/index.js";
import {
  findOwnedProject,
  insertProject,
  updateOwnedProjectWalls,
} from "./project.repository.js";
import type { ProjectData } from "./project.type.js";

export const UPLOAD_FOLDER = "wall-paint/rooms";

// Cloudinary signature: params sorted by name as `name=value&...`, then the secret, SHA-1 hex.
export const createUploadSignature = (): UploadSignature => {
  const params: Record<string, string> = {
    allowed_formats: "jpg,png",
    folder: UPLOAD_FOLDER,
    timestamp: String(Math.floor(Date.now() / 1000)),
    transformation: "c_limit,w_2000,h_2000",
  };
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return {
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    signature: createHash("sha1")
      .update(toSign + env.CLOUDINARY_API_SECRET)
      .digest("hex"),
    params,
  };
};

const toProject = (project: HydratedDocument<ProjectData>): Project => ({
  id: project.id,
  name: project.name,
  imageUrl: project.imageUrl,
  imageWidth: project.imageWidth,
  imageHeight: project.imageHeight,
  // Walls saved before labels existed have none.
  walls: project.walls.map((wall) => ({ ...wall, label: wall.label ?? null })),
  createdAt: project.createdAt.toISOString(),
  updatedAt: project.updatedAt.toISOString(),
});

// Missing and not-yours look the same, so other users' ids are not revealed.
const toOwnedProject = (project: HydratedDocument<ProjectData> | null) => {
  if (!project) throw new HttpError(404, "Project not found");
  return toProject(project);
};

export const createProject = async (ownerId: string, dto: CreateProjectDto) =>
  toProject(
    await insertProject({
      ...dto,
      owner: new Types.ObjectId(ownerId),
      walls: [],
    }),
  );

export const getProject = async (ownerId: string, id: string) =>
  toOwnedProject(await findOwnedProject(id, ownerId));

export const saveWalls = async (ownerId: string, id: string, walls: Wall[]) =>
  toOwnedProject(await updateOwnedProjectWalls(id, ownerId, walls));
