import type { ApiResponse, AppSettings } from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getSettings = async (): Promise<AppSettings> =>
  (await api.get<ApiResponse<AppSettings>>(API_ENDPOINTS.settings)).data
    .payload;

export const saveSettings = async (body: AppSettings): Promise<AppSettings> =>
  (await api.put<ApiResponse<AppSettings>>(API_ENDPOINTS.settings, body)).data
    .payload;
