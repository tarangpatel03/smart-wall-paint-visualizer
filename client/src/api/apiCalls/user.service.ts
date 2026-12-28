import type { AdminUser, ApiResponse } from "@shared";

import { API_ENDPOINTS } from "@/constants";

import { api } from "../axios.config";

export const getUsers = async (): Promise<AdminUser[]> =>
  (await api.get<ApiResponse<AdminUser[]>>(API_ENDPOINTS.users.list)).data
    .payload;
