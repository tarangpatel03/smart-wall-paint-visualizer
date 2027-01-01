export const API_ENDPOINTS = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  colours: {
    list: "/colours",
    all: "/colours/all",
    detail: (id: string) => `/colours/${id}`,
    favourite: (id: string) => `/colours/${id}/favourite`,
  },
  options: {
    list: "/options",
    create: "/options",
    detail: (id: string) => `/options/${id}`,
  },
  patterns: {
    list: "/patterns",
    all: "/patterns/all",
    create: "/patterns",
    detail: (id: string) => `/patterns/${id}`,
    uploadSignature: "/patterns/upload-signature",
    favourite: (id: string) => `/patterns/${id}/favourite`,
  },
  projects: {
    list: "/projects",
    all: "/projects/all",
    create: "/projects",
    detail: (id: string) => `/projects/${id}`,
    walls: (id: string) => `/projects/${id}/walls`,
    design: (id: string) => `/projects/${id}/design`,
    duplicate: (id: string) => `/projects/${id}/duplicate`,
    uploadSignature: "/projects/upload-signature",
  },
  overview: "/overview",
  settings: "/settings",
  users: {
    list: "/users",
  },
  cloudinaryUpload: (cloudName: string) =>
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
} as const;
