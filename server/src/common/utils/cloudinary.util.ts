import type { UploadSignature } from "@shared";
import { createHash } from "node:crypto";

import { env } from "../config/index.js";

// Cloudinary signature: params sorted by name as `name=value&...`, then the secret, SHA-1 hex.
const signParams = (params: Record<string, string>) => {
  const toSign = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1")
    .update(toSign + env.CLOUDINARY_API_SECRET)
    .digest("hex");
};

const timestamp = () => String(Math.floor(Date.now() / 1000));

// A signed upload into one folder, shrunk to `maxSide` pixels.
export const createSignedUpload = (
  folder: string,
  maxSide: number,
): UploadSignature => {
  const params: Record<string, string> = {
    allowed_formats: "jpg,png,webp",
    folder,
    timestamp: timestamp(),
    transformation: `c_limit,w_${maxSide},h_${maxSide}`,
  };
  return {
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    signature: signParams(params),
    params,
  };
};

export const destroyPicture = async (publicId: string) => {
  const params: Record<string, string> = {
    invalidate: "true",
    public_id: publicId,
    timestamp: timestamp(),
  };
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/destroy`,
    {
      method: "POST",
      body: new URLSearchParams({
        ...params,
        api_key: env.CLOUDINARY_API_KEY,
        signature: signParams(params),
      }),
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) throw new Error(`Cloudinary destroy: ${response.status}`);
};
