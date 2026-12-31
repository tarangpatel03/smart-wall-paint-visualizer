import { createQueryKeys } from "./queryKeyFactory.util";

const authKeys = createQueryKeys("auth");
const colourKeys = createQueryKeys("colours");
const projectKeys = createQueryKeys("projects");

export const QUERY_KEYS = {
  auth: {
    ...authKeys,
    me: [...authKeys.all, "me"] as const,
    logout: [...authKeys.all, "logout"] as const,
  },
  // admin: every colour, whatever its status.
  colours: {
    ...colourKeys,
    admin: [...colourKeys.all, "admin"] as const,
    favourite: [...colourKeys.all, "favourite"] as const,
  },
  overview: createQueryKeys("overview"),
  // admin: every user's saved designs.
  projects: { ...projectKeys, admin: [...projectKeys.all, "admin"] as const },
  segments: createQueryKeys("segments"),
  settings: createQueryKeys("settings"),
  users: createQueryKeys("users"),
};
