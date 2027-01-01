import type {
  ApiResponse,
  Pattern,
  PublicUser,
  SavePatternRequest,
  UploadSignature,
} from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";
import { uploadToCloudinary } from "./upload.service";

export const getPatterns = async (): Promise<Pattern[]> =>
  (await api.get<ApiResponse<Pattern[]>>(API_ENDPOINTS.patterns.list)).data
    .payload;

export const getAllPatterns = async (): Promise<Pattern[]> =>
  (await api.get<ApiResponse<Pattern[]>>(API_ENDPOINTS.patterns.all)).data
    .payload;

export const uploadPatternImage = async (file: File) => {
  const signature = (
    await api.post<ApiResponse<UploadSignature>>(
      API_ENDPOINTS.patterns.uploadSignature,
    )
  ).data.payload;
  const data = await uploadToCloudinary(file, signature);
  return { imageUrl: data.secure_url, imagePublicId: data.public_id };
};

export const createPattern = async (
  body: SavePatternRequest,
): Promise<Pattern> =>
  (await api.post<ApiResponse<Pattern>>(API_ENDPOINTS.patterns.create, body))
    .data.payload;

export const updatePattern = async (
  id: string,
  body: SavePatternRequest,
): Promise<Pattern> =>
  (await api.put<ApiResponse<Pattern>>(API_ENDPOINTS.patterns.detail(id), body))
    .data.payload;

// The hidden pattern when a saved design uses it, otherwise null.
export const deletePattern = async (id: string): Promise<Pattern | null> =>
  (
    await api.delete<ApiResponse<Pattern | null>>(
      API_ENDPOINTS.patterns.detail(id),
    )
  ).data.payload;

export const addFavouritePattern = async (id: string): Promise<PublicUser> =>
  (await api.put<ApiResponse<PublicUser>>(API_ENDPOINTS.patterns.favourite(id)))
    .data.payload;

export const removeFavouritePattern = async (id: string): Promise<PublicUser> =>
  (
    await api.delete<ApiResponse<PublicUser>>(
      API_ENDPOINTS.patterns.favourite(id),
    )
  ).data.payload;
