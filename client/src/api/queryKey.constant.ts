import { createQueryKeys } from "./queryKeyFactory.util";

const authKeys = createQueryKeys("auth");

export const QUERY_KEYS = {
  auth: { ...authKeys, me: [...authKeys.all, "me"] as const },
  colours: createQueryKeys("colours"),
  projects: createQueryKeys("projects"),
  segments: createQueryKeys("segments"),
};
