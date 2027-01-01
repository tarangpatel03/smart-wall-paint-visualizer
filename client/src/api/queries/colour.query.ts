import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { SaveColourRequest } from "@shared";

import {
  addFavouriteColour,
  createColour,
  deleteColour,
  getAllColours,
  getColours,
  removeFavouriteColour,
  updateColour,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

export interface ToggleFavouriteVariables {
  id: string;
  isFavourite: boolean;
}

interface SaveColourVariables extends SaveColourRequest {
  // Null adds a new colour.
  id: string | null;
}

export const useColours = () =>
  useQuery({ queryKey: QUERY_KEYS.colours.lists(), queryFn: getColours });

// The server returns the updated user, so favourites stay in the auth.me cache.
export const useToggleFavouriteColour = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: QUERY_KEYS.colours.favourite,
    mutationFn: ({ id, isFavourite }: ToggleFavouriteVariables) =>
      isFavourite ? removeFavouriteColour(id) : addFavouriteColour(id),
    onSuccess: (user) => queryClient.setQueryData(QUERY_KEYS.auth.me, user),
  });
};

// Every colour still saving, not only the last one pressed.
export const useSavingFavouriteIds = () =>
  useMutationState({
    filters: {
      mutationKey: QUERY_KEYS.colours.favourite,
      status: "pending",
    },
    select: (mutation) =>
      (mutation.state.variables as ToggleFavouriteVariables).id,
  });

export const useAllColours = () =>
  useQuery({ queryKey: QUERY_KEYS.colours.admin, queryFn: getAllColours });

// Admin list, library and picker all show colours.
const useRefreshColours = () => {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.colours.all });
};

export const useSaveColour = () => {
  const refreshColours = useRefreshColours();
  return useMutation({
    mutationFn: ({ id, ...body }: SaveColourVariables) =>
      id === null ? createColour(body) : updateColour(id, body),
    onSuccess: refreshColours,
  });
};

export const useDeleteColour = () => {
  const refreshColours = useRefreshColours();
  return useMutation({ mutationFn: deleteColour, onSuccess: refreshColours });
};
