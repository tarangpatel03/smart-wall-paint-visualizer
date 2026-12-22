import type { ApiResponse, Colour, PublicUser } from "@shared";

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
