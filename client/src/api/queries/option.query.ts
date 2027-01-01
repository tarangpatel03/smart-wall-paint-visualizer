import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SaveOptionRequest } from "@shared";

import {
  createOption,
  deleteOption,
  getOptions,
  updateOption,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

export const useOptions = () =>
  useQuery({ queryKey: QUERY_KEYS.options.lists(), queryFn: getOptions });

interface SaveOptionVariables extends SaveOptionRequest {
  // Null adds a new entry.
  id: string | null;
}

// A rename also changes the colours and patterns that used the old name.
const useRefreshOptions = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all(
      [QUERY_KEYS.options, QUERY_KEYS.colours, QUERY_KEYS.patterns].map(
        (keys) => queryClient.invalidateQueries({ queryKey: keys.all }),
      ),
    );
};

export const useSaveOption = () => {
  const refreshOptions = useRefreshOptions();
  return useMutation({
    mutationFn: ({ id, ...body }: SaveOptionVariables) =>
      id === null ? createOption(body) : updateOption(id, body),
    onSuccess: refreshOptions,
  });
};

export const useDeleteOption = () => {
  const refreshOptions = useRefreshOptions();
  return useMutation({ mutationFn: deleteOption, onSuccess: refreshOptions });
};
