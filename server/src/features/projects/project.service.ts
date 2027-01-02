import type { AdminDesign, Project, ProjectSummary, Wall } from "@shared";
import { Types, type HydratedDocument } from "mongoose";

import { HttpError } from "../../common/errors/index.js";
import {
  createSignedUpload,
  destroyPicture,
} from "../../common/utils/index.js";
import { recordActivity } from "../activity/index.js";
import { getSettings } from "../settings/index.js";
import type {
  CreateProjectDto,
  SaveDesignDto,
  UpdateProjectDto,
} from "./dto/index.js";
import { UPLOAD_FOLDER } from "./project.constant.js";
import {
  deleteOwnedProject,
  findAllSavedProjects,
  findOwnedProject,
  findSavedProjects,
  insertProject,
  isNameTaken,
  isPictureUsed,
  updateOwnedProject,
} from "./project.repository.js";
import type { ProjectData } from "./project.type.js";

// Every type, whatever the settings: saved design pictures are JPG and use this too.
export const createUploadSignature = () =>
  createSignedUpload(UPLOAD_FOLDER, 2000);

const toProject = (project: HydratedDocument<ProjectData>): Project => ({
  id: project.id,
  name: project.name,
  imageUrl: project.imageUrl,
  imageWidth: project.imageWidth,
  imageHeight: project.imageHeight,
  // Walls saved before labels existed have none.
  walls: project.walls.map((wall) => ({ ...wall, label: wall.label ?? null })),
  trials: project.trials,
  activeTrialId: project.activeTrialId,
  createdAt: project.createdAt.toISOString(),
  updatedAt: project.updatedAt.toISOString(),
});

// Without owner, so a project with its owner filled in fits too.
const toSummary = (
  project: Omit<HydratedDocument<ProjectData>, "owner">,
): ProjectSummary => {
  const trial = project.trials.find(({ id }) => id === project.activeTrialId);
  const wallColours = trial?.isDualTone
    ? Object.values(trial.wallColourIds)
    : [];
  const colourIds = wallColours.length
    ? wallColours
    : trial
      ? [trial.colourId]
      : [];
  return {
    id: project.id,
    name: project.name,
    previewUrl: project.previewUrl,
    // "" is an unpainted wall.
    colourIds: [...new Set(colourIds)].filter(Boolean),
    isFavourite: project.isFavourite,
    savedAt: (project.savedAt ?? project.updatedAt).toISOString(),
  };
};

// Missing and not-yours look the same, so other users' ids are not revealed.
const requireFound = (project: HydratedDocument<ProjectData> | null) => {
  if (!project) throw new HttpError(404, "Project not found");
  return project;
};

const toOwnedProject = (project: HydratedDocument<ProjectData> | null) =>
  toProject(requireFound(project));

// Never fails the request: at worst a picture stays in Cloudinary.
const removeUnusedPictures = async (publicIds: string[]) => {
  await Promise.all(
    [...new Set(publicIds.filter(Boolean))].map(async (publicId) => {
      try {
        if (!(await isPictureUsed(publicId))) await destroyPicture(publicId);
      } catch (error) {
        console.error(error);
      }
    }),
  );
};

const DEFAULT_NAME = "Untitled room";

// `base`, or `base 2`, `base 3`… until no saved design has it.
// shortcut: two saves at the same moment can still pick one name; add a unique index if it matters.
const getFreeName = async (ownerId: string, base: string) => {
  let name = base;
  for (let n = 2; await isNameTaken(ownerId, name); n++) name = `${base} ${n}`;
  return name;
};

// For a name the user typed: refused, not changed.
const requireFreeName = async (
  ownerId: string,
  name: string,
  exceptId?: string,
) => {
  if (await isNameTaken(ownerId, name, exceptId))
    throw new HttpError(409, "You already have a design with this name");
};

export const createProject = async (ownerId: string, dto: CreateProjectDto) => {
  const { allowedTypes } = await getSettings();
  // Cloudinary ends the URL with the type it detected.
  const type = dto.imageUrl.split(".").pop();
  if (!allowedTypes.some((allowed) => allowed === type)) {
    throw new HttpError(400, "This type of photo is not allowed");
  }
  if (dto.name) await requireFreeName(ownerId, dto.name);
  const project = await insertProject({
    ...dto,
    name: dto.name || (await getFreeName(ownerId, DEFAULT_NAME)),
    owner: new Types.ObjectId(ownerId),
    walls: [],
  });
  await recordActivity("upload", ownerId, project.name);
  return toProject(project);
};

export const getProject = async (ownerId: string, id: string) =>
  toOwnedProject(await findOwnedProject(id, ownerId));

export const saveWalls = async (ownerId: string, id: string, walls: Wall[]) =>
  toOwnedProject(await updateOwnedProject(id, ownerId, { walls }));

export const saveDesign = async (
  ownerId: string,
  id: string,
  dto: SaveDesignDto,
) => {
  const before = requireFound(await findOwnedProject(id, ownerId));
  // An unfinished upload can share a name with a design saved since; it is numbered now.
  const name = before.savedAt
    ? before.name
    : await getFreeName(
        ownerId,
        before.name.replace(/^Untitled room \d+$/, DEFAULT_NAME),
      );
  const project = toOwnedProject(
    await updateOwnedProject(id, ownerId, {
      ...dto,
      name,
      savedAt: new Date(),
    }),
  );
  // First save only. A duplicate already has a saved date, so it never counts.
  if (!before.savedAt) await recordActivity("save", ownerId, project.name);
  if (before.previewPublicId !== dto.previewPublicId)
    await removeUnusedPictures([before.previewPublicId]);
  return project;
};

export const listProjects = async (ownerId: string) =>
  (await findSavedProjects(ownerId)).map(toSummary);

export const listAllDesigns = async (): Promise<AdminDesign[]> =>
  (await findAllSavedProjects()).flatMap((project) => {
    const { owner } = project;
    if (!owner) return [];
    return {
      ...toSummary(project),
      owner: { id: String(owner._id), name: owner.name, email: owner.email },
    };
  });

export const updateProject = async (
  ownerId: string,
  id: string,
  dto: UpdateProjectDto,
) => {
  if (dto.name) await requireFreeName(ownerId, dto.name, id);
  return toSummary(requireFound(await updateOwnedProject(id, ownerId, dto)));
};

// The copy shares the source's pictures.
export const duplicateProject = async (ownerId: string, id: string) => {
  const source = requireFound(await findOwnedProject(id, ownerId));
  return toSummary(
    await insertProject({
      owner: source.owner,
      // Leaves room for " copy 99" within the 60 characters a name may have.
      name: await getFreeName(ownerId, `${source.name.slice(0, 52)} copy`),
      imageUrl: source.imageUrl,
      imagePublicId: source.imagePublicId,
      imageWidth: source.imageWidth,
      imageHeight: source.imageHeight,
      walls: source.walls,
      trials: source.trials,
      activeTrialId: source.activeTrialId,
      previewUrl: source.previewUrl,
      previewPublicId: source.previewPublicId,
      savedAt: source.savedAt && new Date(),
    }),
  );
};

export const deleteProject = async (ownerId: string, id: string) => {
  const project = requireFound(await deleteOwnedProject(id, ownerId));
  await removeUnusedPictures([project.imagePublicId, project.previewPublicId]);
};
