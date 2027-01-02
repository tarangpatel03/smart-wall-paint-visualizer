import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

// Opens each new page at the top; Back and Forward keep the browser's position.
export const useScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname]);
};
