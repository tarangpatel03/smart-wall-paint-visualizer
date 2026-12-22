export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  colours: {
    list: "/colours",
    favourite: (id: string) => `/colours/${id}/favourite`,
  },
} as const;
