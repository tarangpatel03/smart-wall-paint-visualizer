import { API_ENDPOINTS } from "@/constants";
import type { AuthUser, LoginValues } from "@/types";

import { api } from "../axios.config";

interface UserResponse {
  user: AuthUser;
}

interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

export const getMe = async (): Promise<AuthUser> =>
  (await api.get<UserResponse>(API_ENDPOINTS.auth.me)).data.user;

export const login = async (values: LoginValues): Promise<AuthUser> =>
  (await api.post<UserResponse>(API_ENDPOINTS.auth.login, values)).data.user;

export const register = async (body: RegisterBody): Promise<AuthUser> =>
  (await api.post<UserResponse>(API_ENDPOINTS.auth.register, body)).data.user;

export const logout = async (): Promise<void> => {
  await api.post(API_ENDPOINTS.auth.logout);
};
