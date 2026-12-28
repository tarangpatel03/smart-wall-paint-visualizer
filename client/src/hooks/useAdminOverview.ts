import { useOverview } from "@/api";
import { toAdminOverview } from "@/utils";

export const useAdminOverview = () => {
  const { data, dataUpdatedAt, isPending, isError, refetch } = useOverview();

  return {
    overview: data && toAdminOverview(data, dataUpdatedAt),
    isLoading: isPending,
    // A failed background refresh keeps showing the numbers already loaded.
    isError: isError && !data,
    retry: () => void refetch(),
  };
};
