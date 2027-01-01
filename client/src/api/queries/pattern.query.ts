import {
  useMutation,
  useMutationState,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { UseQueryResult } from "@tanstack/react-query";
import type { SavePatternRequest } from "@shared";

import type { PatternTile } from "@/types";
import { loadPatternTile } from "@/utils";
import {
  addFavouritePattern,
  createPattern,
  deletePattern,
  getAllPatterns,
  getPatterns,
  removeFavouritePattern,
  updatePattern,
  uploadPatternImage,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";
import type { ToggleFavouriteVariables } from "./colour.query";

export const usePatterns = () =>
  useQuery({ queryKey: QUERY_KEYS.patterns.lists(), queryFn: getPatterns });

export const useAllPatterns = () =>
  useQuery({ queryKey: QUERY_KEYS.patterns.admin, queryFn: getAllPatterns });

interface SavePatternVariables extends SavePatternRequest {
  // Null adds a new pattern.
  id: string | null;
}

// Admin list, library and picker all show patterns.
const useRefreshPatterns = () => {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.patterns.all });
};

export const useUploadPatternImage = () =>
  useMutation({ mutationFn: uploadPatternImage });

export const useSavePattern = () => {
  const refreshPatterns = useRefreshPatterns();
  return useMutation({
    mutationFn: ({ id, ...body }: SavePatternVariables) =>
      id === null ? createPattern(body) : updatePattern(id, body),
    onSuccess: refreshPatterns,
  });
};

export const useDeletePattern = () => {
  const refreshPatterns = useRefreshPatterns();
  return useMutation({ mutationFn: deletePattern, onSuccess: refreshPatterns });
};

// Outside the hook, so the combined result only changes when a tile does.
const combineTiles = (
  results: UseQueryResult<readonly [string, PatternTile]>[],
) => ({
  // Each loaded tile with its address.
  tiles: results.flatMap((result) => (result.data ? [result.data] : [])),
  isPending: results.some((result) => result.isPending),
  isError: results.some((result) => result.isError),
  retry: () =>
    results.forEach((result) => {
      if (result.isError) void result.refetch();
    }),
});

// Tile pixels, read once and kept in memory.
export const usePatternTiles = (urls: string[]) =>
  useQueries({
    queries: urls.map((url) => ({
      queryKey: QUERY_KEYS.patterns.tile(url),
      queryFn: async () => [url, await loadPatternTile(url)] as const,
      staleTime: Infinity,
      gcTime: Infinity,
    })),
    combine: combineTiles,
  });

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
