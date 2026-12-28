import type { ApiResponse, Overview } from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getOverview = async (): Promise<Overview> =>
  (await api.get<ApiResponse<Overview>>(API_ENDPOINTS.overview)).data.payload;
