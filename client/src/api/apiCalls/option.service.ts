import type { ApiResponse, ListOption, SaveOptionRequest } from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getOptions = async (): Promise<ListOption[]> =>
  (await api.get<ApiResponse<ListOption[]>>(API_ENDPOINTS.options.list)).data
    .payload;

export const createOption = async (
  body: SaveOptionRequest,
): Promise<ListOption> =>
  (await api.post<ApiResponse<ListOption>>(API_ENDPOINTS.options.create, body))
    .data.payload;

export const updateOption = async (
  id: string,
  body: SaveOptionRequest,
): Promise<ListOption> =>
  (
    await api.put<ApiResponse<ListOption>>(
      API_ENDPOINTS.options.detail(id),
      body,
    )
  ).data.payload;

export const deleteOption = async (id: string): Promise<null> =>
  (await api.delete<ApiResponse<null>>(API_ENDPOINTS.options.detail(id))).data
    .payload;
