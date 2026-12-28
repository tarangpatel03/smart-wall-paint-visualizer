import axios from "axios";
import type {
  AdminDesign,
  ApiResponse,
  CreateProjectRequest,
  Project,
  ProjectSummary,
  SaveDesignRequest,
  UpdateProjectRequest,
  UploadSignature,
  Wall,
} from "@shared";

import { API_ENDPOINTS } from "@/constants";
import type { UploadedPhoto } from "@/types";

import { api } from "../axios.config";

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
}

export const getUploadSignature = async (
  signal?: AbortSignal,
): Promise<UploadSignature> =>
  (
    await api.post<ApiResponse<UploadSignature>>(
      API_ENDPOINTS.projects.uploadSignature,
      null,
      { signal },
    )
  ).data.payload;

// Sends the photo straight to Cloudinary (plain axios: other host, no cookies, no envelope).
export const uploadRoomPhoto = async (
  file: File,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal,
): Promise<UploadedPhoto> => {
  const { cloudName, apiKey, signature, params } =
    await getUploadSignature(signal);
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", apiKey);
  form.append("signature", signature);
  Object.entries(params).forEach(([key, value]) => form.append(key, value));

  const { data } = await axios.post<CloudinaryUploadResponse>(
    API_ENDPOINTS.cloudinaryUpload(cloudName),
    form,
    {
      signal,
      onUploadProgress: ({ loaded, total }) => {
        if (total) onProgress?.(Math.round((loaded / total) * 100));
      },
    },
  );
  return {
    imageUrl: data.secure_url,
    imagePublicId: data.public_id,
    imageWidth: data.width,
    imageHeight: data.height,
  };
};

export const createProject = async (
  body: CreateProjectRequest,
): Promise<Project> =>
  (await api.post<ApiResponse<Project>>(API_ENDPOINTS.projects.create, body))
    .data.payload;

export const getProject = async (id: string): Promise<Project> =>
  (await api.get<ApiResponse<Project>>(API_ENDPOINTS.projects.detail(id))).data
    .payload;

export const saveProjectWalls = async (
  id: string,
  walls: Wall[],
): Promise<Project> =>
  (
    await api.put<ApiResponse<Project>>(API_ENDPOINTS.projects.walls(id), {
      walls,
    })
  ).data.payload;

export const getProjects = async (): Promise<ProjectSummary[]> =>
  (await api.get<ApiResponse<ProjectSummary[]>>(API_ENDPOINTS.projects.list))
    .data.payload;

export const getAllDesigns = async (): Promise<AdminDesign[]> =>
  (await api.get<ApiResponse<AdminDesign[]>>(API_ENDPOINTS.projects.all)).data
    .payload;

export const saveDesign = async (
  id: string,
  body: SaveDesignRequest,
): Promise<Project> =>
  (await api.put<ApiResponse<Project>>(API_ENDPOINTS.projects.design(id), body))
    .data.payload;

export const updateProject = async (
  id: string,
  body: UpdateProjectRequest,
): Promise<ProjectSummary> =>
  (
    await api.patch<ApiResponse<ProjectSummary>>(
      API_ENDPOINTS.projects.detail(id),
      body,
    )
  ).data.payload;

export const duplicateProject = async (id: string): Promise<ProjectSummary> =>
  (
    await api.post<ApiResponse<ProjectSummary>>(
      API_ENDPOINTS.projects.duplicate(id),
    )
  ).data.payload;

export const deleteProject = async (id: string): Promise<void> => {
  await api.delete(API_ENDPOINTS.projects.detail(id));
};

// A saved picture from Cloudinary (plain axios, like the upload).
export const getPicture = async (url: string): Promise<Blob> =>
  (await axios.get<Blob>(url, { responseType: "blob" })).data;
