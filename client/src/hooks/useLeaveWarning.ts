import { useEffect } from "react";
import { useBlocker } from "react-router";

// Holds the user on a page with unsaved changes: the returned blocker covers links and
// browser Back; refresh and closing the tab get the browser's own warning.
export const useLeaveWarning = (hasChanges: boolean) => {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasChanges && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (!hasChanges) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasChanges]);

  return blocker;
};
