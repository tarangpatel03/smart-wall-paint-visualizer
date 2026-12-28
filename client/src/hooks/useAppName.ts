import { useSettings } from "@/api";
import { APP_NAME } from "@/constants";

// Empty while loading, so a renamed app never flashes the default name.
export const useAppName = () => {
  const { data, isPending } = useSettings();
  return isPending ? "" : (data?.appName ?? APP_NAME);
};
