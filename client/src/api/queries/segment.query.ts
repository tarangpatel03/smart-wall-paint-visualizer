import { skipToken, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { segmentPhoto } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

// Detected classes of a photo, analysed once per session; progress is the first model download in percent.
export const useSegmentation = (imageUrl?: string) => {
  const [progress, setProgress] = useState(0);
  const query = useQuery({
    queryKey: QUERY_KEYS.segments.detail(imageUrl ?? ""),
    queryFn: imageUrl ? () => segmentPhoto(imageUrl, setProgress) : skipToken,
    staleTime: Infinity,
    retry: 1,
  });
  return { ...query, progress };
};
