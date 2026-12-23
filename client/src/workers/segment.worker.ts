import {
  pipeline,
  RawImage,
  type ProgressInfo,
} from "@huggingface/transformers";

import type { Segment, SegmentRequest, SegmentResponse } from "@/types";
import { getGuide, refineMask } from "./maskRefine.util";

// Kept here, not in @/constants: that barrel pulls in React components, which crash a worker.
const SEGMENT_MODEL_ID = "Xenova/segformer-b2-finetuned-ade-512-512";
// Classes covering less of the photo than this are dropped as noise.
const SEGMENT_MIN_AREA = 0.01;

const post = (message: SegmentResponse, transfer: Transferable[] = []) =>
  self.postMessage(message, { transfer });

// Model download progress goes to the request that started the load.
let loadingId = 0;

const onProgress = (info: ProgressInfo) => {
  if (info.status === "progress_total")
    post({ id: loadingId, type: "progress", progress: info.progress });
};

const loadSegmenter = (device: "webgpu" | "wasm") =>
  pipeline("image-segmentation", SEGMENT_MODEL_ID, {
    device,
    // Quantized: ~29 MB instead of 110 MB.
    dtype: "q8",
    progress_callback: onProgress,
  });

// navigator.gpu can exist with no usable GPU ("No available adapters"), so ask for an adapter first.
const hasWebGpu = async () => {
  try {
    const { gpu } = navigator as Navigator & {
      gpu?: { requestAdapter: () => Promise<unknown> };
    };
    return Boolean(await gpu?.requestAdapter());
  } catch {
    return false;
  }
};

const createSegmenter = () =>
  hasWebGpu()
    .then((canUseGpu) =>
      canUseGpu
        ? loadSegmenter("webgpu").catch(() => loadSegmenter("wasm"))
        : loadSegmenter("wasm"),
    )
    .catch((error: unknown) => {
      // A failed load can be tried again by the next request.
      segmenter = undefined;
      throw error;
    });

let segmenter: ReturnType<typeof createSegmenter> | undefined;

const getArea = (mask: ArrayLike<number>) => {
  let count = 0;
  for (let index = 0; index < mask.length; index += 1)
    if (mask[index] > 127) count += 1;
  return count / mask.length;
};

self.addEventListener(
  "message",
  async ({ data: { id, imageUrl } }: MessageEvent<SegmentRequest>) => {
    try {
      loadingId = id;
      segmenter ??= createSegmenter();
      // Loaded once: the model reads it and its pixels guide the edge snap.
      const image = await RawImage.fromURL(imageUrl);
      const output = await (await segmenter)(image);
      const guide = getGuide(
        image.data,
        image.channels,
        image.width,
        image.height,
      );
      const segments: Segment[] = output
        .filter(
          ({ label, mask }) => label && getArea(mask.data) >= SEGMENT_MIN_AREA,
        )
        .map(({ label, mask }) => ({
          label: label ?? "",
          width: mask.width,
          height: mask.height,
          mask:
            mask.width === image.width && mask.height === image.height
              ? refineMask(mask.data, guide, mask.width, mask.height)
              : new Uint8ClampedArray(mask.data),
        }));
      post(
        { id, type: "done", segments },
        segments.map((segment) => segment.mask.buffer as ArrayBuffer),
      );
    } catch (error) {
      // The page only shows a friendly notice, so keep the real cause in the console.
      console.error("Segmentation failed", error);
      post({
        id,
        type: "error",
        message: error instanceof Error ? error.message : "Segmentation failed",
      });
    }
  },
);
