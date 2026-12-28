import { useEffect } from "react";
import { matchPath, useLocation } from "react-router";

import { PAGE_TITLES } from "@/constants";
import { useAppName } from "./useAppName";
import { useAuthMode } from "./useAuthMode";

// Names the browser tab after the open page.
export const useDocumentTitle = () => {
  const { pathname } = useLocation();
  const appName = useAppName();
  const { mode } = useAuthMode();

  useEffect(() => {
    if (!appName) return;
    const match = PAGE_TITLES.find(({ path }) => matchPath(path, pathname));
    const page = mode === "register" && match?.registerTitle;
    document.title = match
      ? `${page || match.title} | ${appName}`
      : `${appName} Paint Visualizer`;
  }, [pathname, appName, mode]);
};
