import type { Segment, SegmentRequest, SegmentResponse } from "@/types";
import { createSegmentWorker } from "@/workers";

// One worker for the session, so the model loads once.
let worker: Worker | undefined;
let nextId = 0;

// Splits the photo into detected classes in the worker; onProgress gets the model download percent.
export const segmentPhoto = (
  imageUrl: string,
  onProgress: (progress: number) => void,
) =>
  new Promise<Segment[]>((resolve, reject) => {
    worker ??= createSegmentWorker();
    const current = worker;
    nextId += 1;
    const id = nextId;

    const finish = () => {
      current.removeEventListener("message", onMessage);
      current.removeEventListener("error", onError);
    };

    const onMessage = ({ data: reply }: MessageEvent<SegmentResponse>) => {
      if (reply.id !== id) return;
      if (reply.type === "progress") {
        onProgress(reply.progress);
        return;
      }
      finish();
      if (reply.type === "done") resolve(reply.segments);
      else reject(new Error(reply.message));
    };

    // The worker itself crashed: drop it so the next request starts a fresh one.
    const onError = () => {
      finish();
      current.terminate();
      if (worker === current) worker = undefined;
      reject(new Error("Segmentation worker failed"));
    };

    current.addEventListener("message", onMessage);
    current.addEventListener("error", onError);
    current.postMessage({ id, imageUrl } satisfies SegmentRequest);
  });
