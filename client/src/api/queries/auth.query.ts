import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { PublicUser } from "@shared";

import { getMe, login, logout, register } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

// The signed-in user lives in the query cache; a failed /me means signed out.
export const useAuth = () => {
  const queryClient = useQueryClient();
  const meQuery = useQuery({
    queryKey: QUERY_KEYS.auth.me,
    queryFn: getMe,
    retry: false,
    staleTime: Infinity,
  });

  const setUser = (user: PublicUser | null) =>
    queryClient.setQueryData(QUERY_KEYS.auth.me, user);

  const loginMutation = useMutation({ mutationFn: login, onSuccess: setUser });
  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: setUser,
  });
  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => setUser(null),
  });

  return {
    user: meQuery.data ?? null,
    isLoading: meQuery.isLoading,
    login: loginMutation,
    register: registerMutation,
    logout: logoutMutation,
  };
};
