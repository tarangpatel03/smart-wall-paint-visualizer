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
  projects: {
    list: "/projects",
    create: "/projects",
    detail: (id: string) => `/projects/${id}`,
    walls: (id: string) => `/projects/${id}/walls`,
    design: (id: string) => `/projects/${id}/design`,
    duplicate: (id: string) => `/projects/${id}/duplicate`,
    uploadSignature: "/projects/upload-signature",
  },
  cloudinaryUpload: (cloudName: string) =>
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
} as const;
