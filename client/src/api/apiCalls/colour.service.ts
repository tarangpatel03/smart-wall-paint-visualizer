import type {
  ApiResponse,
  Colour,
  PublicUser,
  SaveColourRequest,
} from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getColours = async (): Promise<Colour[]> =>
  (await api.get<ApiResponse<Colour[]>>(API_ENDPOINTS.colours.list)).data
    .payload;

export const addFavouriteColour = async (id: string): Promise<PublicUser> =>
  (await api.put<ApiResponse<PublicUser>>(API_ENDPOINTS.colours.favourite(id)))
    .data.payload;

export const removeFavouriteColour = async (id: string): Promise<PublicUser> =>
  (
    await api.delete<ApiResponse<PublicUser>>(
      API_ENDPOINTS.colours.favourite(id),
    )
  ).data.payload;

export const getAllColours = async (): Promise<Colour[]> =>
  (await api.get<ApiResponse<Colour[]>>(API_ENDPOINTS.colours.all)).data
    .payload;

export const createColour = async (body: SaveColourRequest): Promise<Colour> =>
  (await api.post<ApiResponse<Colour>>(API_ENDPOINTS.colours.list, body)).data
    .payload;

export const updateColour = async (
  id: string,
  body: SaveColourRequest,
): Promise<Colour> =>
  (await api.put<ApiResponse<Colour>>(API_ENDPOINTS.colours.detail(id), body))
    .data.payload;

// Null when deleted; the colour when it was only hidden because designs use it.
export const deleteColour = async (id: string): Promise<Colour | null> =>
  (
    await api.delete<ApiResponse<Colour | null>>(
      API_ENDPOINTS.colours.detail(id),
    )
  ).data.payload;
