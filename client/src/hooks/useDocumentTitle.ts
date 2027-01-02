import { useEffect } from "react";
import { matchPath, useLocation } from "react-router";

import { PAGE_TITLES, ROUTE_PATHS } from "@/constants";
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
    // The landing page is unlisted; any other unlisted address is the 404 page.
    const title =
      page ||
      match?.title ||
      (pathname !== ROUTE_PATHS.landing && "Page not found");
    document.title = title
      ? `${title} | ${appName}`
      : `${appName} Paint Visualizer`;
  }, [pathname, appName, mode]);
};
