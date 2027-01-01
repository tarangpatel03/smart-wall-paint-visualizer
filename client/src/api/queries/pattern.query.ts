import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  addFavouritePattern,
  getPatterns,
  removeFavouritePattern,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";
import type { ToggleFavouriteVariables } from "./colour.query";

export const usePatterns = () =>
  useQuery({ queryKey: QUERY_KEYS.patterns.lists(), queryFn: getPatterns });

// The server returns the updated user, so favourites stay in the auth.me cache.
export const useToggleFavouritePattern = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: QUERY_KEYS.patterns.favourite,
    mutationFn: ({ id, isFavourite }: ToggleFavouriteVariables) =>
      isFavourite ? removeFavouritePattern(id) : addFavouritePattern(id),
    onSuccess: (user) => queryClient.setQueryData(QUERY_KEYS.auth.me, user),
  });
};

// Every pattern still saving, not only the last one pressed.
export const useSavingFavouritePatternIds = () =>
  useMutationState({
    filters: {
      mutationKey: QUERY_KEYS.patterns.favourite,
      status: "pending",
    },
    select: (mutation) =>
      (mutation.state.variables as ToggleFavouriteVariables).id,
  });
