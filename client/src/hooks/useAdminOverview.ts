import { useEffect, useState } from "react";

import { ADMIN_LOAD_DELAY_MS, ADMIN_OVERVIEW } from "@/constants";
import type { AdminOverview } from "@/types";

// Simulates a first load of the overview data. Replace with an API call in Phase 7.
export const useAdminOverview = () => {
  const [overview, setOverview] = useState<AdminOverview | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setOverview(ADMIN_OVERVIEW),
      ADMIN_LOAD_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return { overview, isLoading: overview === null };
};
