import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getSettings, saveSettings } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

// Every header reads the settings, so they are kept for a while between pages.
export const useSettings = () =>
  useQuery({
    queryKey: QUERY_KEYS.settings.all,
    queryFn: getSettings,
    staleTime: 5 * 60 * 1000,
  });

export const useSaveSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveSettings,
    onSuccess: (settings) =>
      queryClient.setQueryData(QUERY_KEYS.settings.all, settings),
  });
};
