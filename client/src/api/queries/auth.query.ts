import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { PublicUser } from "@shared";

import { getMe, login, logout, register } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

// Removed on logout, so the next person on this browser never sees them.
const PRIVATE_KEYS = [
  QUERY_KEYS.projects.all,
  QUERY_KEYS.colours.all,
  QUERY_KEYS.users.all,
  QUERY_KEYS.overview.all,
];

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
    mutationKey: QUERY_KEYS.auth.logout,
    mutationFn: logout,
    onSuccess: () => {
      setUser(null);
      PRIVATE_KEYS.forEach((queryKey) =>
        queryClient.removeQueries({ queryKey }),
      );
    },
  });
  // Counts logouts started anywhere, not only by this component.
  const isLoggingOut =
    useIsMutating({ mutationKey: QUERY_KEYS.auth.logout }) > 0;

  return {
    user: meQuery.data ?? null,
    isLoading: meQuery.isLoading,
    isLoggingOut,
    login: loginMutation,
    register: registerMutation,
    logout: logoutMutation,
  };
};
