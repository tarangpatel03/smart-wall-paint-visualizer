import { useQuery } from "@tanstack/react-query";

import { getUsers } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

export const useUsers = () =>
  useQuery({ queryKey: QUERY_KEYS.users.lists(), queryFn: getUsers });
