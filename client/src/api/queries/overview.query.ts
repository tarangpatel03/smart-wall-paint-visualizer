import { useQuery } from "@tanstack/react-query";

import { getOverview } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

export const useOverview = () =>
  useQuery({ queryKey: QUERY_KEYS.overview.all, queryFn: getOverview });
