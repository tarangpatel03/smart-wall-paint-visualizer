import type { ApiResponse, PublicUser } from "@shared";

import { API_ENDPOINTS } from "@/constants";
import type { LoginValues } from "@/types";

import { api } from "../axios.config";

interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

export const getMe = async (): Promise<PublicUser | null> =>
  (await api.get<ApiResponse<PublicUser | null>>(API_ENDPOINTS.auth.me)).data
    .payload;

export const login = async (values: LoginValues): Promise<PublicUser> =>
  (await api.post<ApiResponse<PublicUser>>(API_ENDPOINTS.auth.login, values))
    .data.payload;

export const register = async (body: RegisterBody): Promise<PublicUser> =>
  (await api.post<ApiResponse<PublicUser>>(API_ENDPOINTS.auth.register, body))
    .data.payload;

export const logout = async (): Promise<void> => {
  await api.post(API_ENDPOINTS.auth.logout);
};
