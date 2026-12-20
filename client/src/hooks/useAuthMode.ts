import { useSearchParams } from "react-router";

import type { AuthMode } from "@/types/auth.type";

export const useAuthMode = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const mode: AuthMode =
    searchParams.get("mode") === "register" ? "register" : "login";

  const setMode = (nextMode: AuthMode) =>
    setSearchParams(nextMode === "register" ? { mode: nextMode } : {});

  return { mode, setMode };
};
