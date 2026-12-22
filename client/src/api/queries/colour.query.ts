import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  addFavouriteColour,
  getColours,
  removeFavouriteColour,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

interface ToggleFavouriteVariables {
  id: string;
  isFavourite: boolean;
}

export const useColours = () =>
  useQuery({ queryKey: QUERY_KEYS.colours.lists(), queryFn: getColours });

// The server returns the updated user, so favourites stay in the auth.me cache.
export const useToggleFavouriteColour = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isFavourite }: ToggleFavouriteVariables) =>
      isFavourite ? removeFavouriteColour(id) : addFavouriteColour(id),
    onSuccess: (user) => queryClient.setQueryData(QUERY_KEYS.auth.me, user),
  });
};
