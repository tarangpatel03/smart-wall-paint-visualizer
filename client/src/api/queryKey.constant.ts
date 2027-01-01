import { createQueryKeys } from "./queryKeyFactory.util";

const authKeys = createQueryKeys("auth");
const colourKeys = createQueryKeys("colours");
const patternKeys = createQueryKeys("patterns");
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
  options: createQueryKeys("options"),
  overview: createQueryKeys("overview"),
  patterns: {
    ...patternKeys,
    admin: [...patternKeys.all, "admin"] as const,
    favourite: [...patternKeys.all, "favourite"] as const,
    tile: (url: string) => [...patternKeys.all, "tile", url] as const,
  },
  // admin: every user's saved designs.
  projects: { ...projectKeys, admin: [...projectKeys.all, "admin"] as const },
  segments: createQueryKeys("segments"),
  settings: createQueryKeys("settings"),
  users: createQueryKeys("users"),
};
