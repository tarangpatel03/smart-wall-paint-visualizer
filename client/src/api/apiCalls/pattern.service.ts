import type { ApiResponse, Pattern, PublicUser } from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getPatterns = async (): Promise<Pattern[]> =>
  (await api.get<ApiResponse<Pattern[]>>(API_ENDPOINTS.patterns.list)).data
    .payload;

export const getAllPatterns = async (): Promise<Pattern[]> =>
  (await api.get<ApiResponse<Pattern[]>>(API_ENDPOINTS.patterns.all)).data
    .payload;

export const addFavouritePattern = async (id: string): Promise<PublicUser> =>
  (await api.put<ApiResponse<PublicUser>>(API_ENDPOINTS.patterns.favourite(id)))
    .data.payload;

export const removeFavouritePattern = async (id: string): Promise<PublicUser> =>
  (
    await api.delete<ApiResponse<PublicUser>>(
      API_ENDPOINTS.patterns.favourite(id),
    )
  ).data.payload;
