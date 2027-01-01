import axios from "axios";
import type { UploadSignature } from "@shared";

import { API_ENDPOINTS } from "@/constants";

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  width: number;
  height: number;
}

// Sends a file straight to Cloudinary (plain axios: other host, no cookies, no envelope).
export const uploadToCloudinary = async (
  file: File,
  { cloudName, apiKey, signature, params }: UploadSignature,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal,
) => {
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", apiKey);
  form.append("signature", signature);
  Object.entries(params).forEach(([key, value]) => form.append(key, value));

  const { data } = await axios.post<CloudinaryUploadResponse>(
    API_ENDPOINTS.cloudinaryUpload(cloudName),
    form,
    {
      signal,
      onUploadProgress: ({ loaded, total }) => {
        if (total) onProgress?.(Math.round((loaded / total) * 100));
      },
    },
  );
  return data;
};
